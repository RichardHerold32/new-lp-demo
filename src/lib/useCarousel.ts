"use client";

import {
  useRef,
  useState,
  useSyncExternalStore,
  type DragEvent,
  type FocusEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";

function subscribeToResize(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

/** Pointer travel before a press counts as a drag instead of a click. */
const DRAG_START = 6;
/** Share of a slide's width a drag must cover to move to the next slide. */
const DRAG_COMMIT = 0.15;
/** How far the track follows the pointer when pulled past the first or last slide. */
const EDGE_RESISTANCE = 0.3;

/**
 * State and handlers for a slider that moves one slide at a time, with mouse drag and touch swipe.
 *
 * Spread `viewport` on the clipping element and set `trackTransform` on the flex row inside it.
 * Each slide needs a `data-slide` index, and its width must match what `getVisibleCount` returns.
 * `getVisibleCount` must be a stable (module-level) function; `serverVisible` is its value before hydration.
 */
export function useCarousel(count: number, getVisibleCount: () => number, serverVisible: number) {
  const visible = useSyncExternalStore(subscribeToResize, getVisibleCount, () => serverVisible);
  const [index, setIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const press = useRef<{ id: number; x: number; y: number; active: boolean } | null>(null);
  const suppressClick = useRef(false);

  const maxIndex = Math.max(0, count - visible);
  const current = Math.min(index, maxIndex);
  const goTo = (next: number) => setIndex(Math.max(0, Math.min(next, maxIndex)));

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    suppressClick.current = false;
    press.current = { id: event.pointerId, x: event.clientX, y: event.clientY, active: false };
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const start = press.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    if (!start.active) {
      // Mostly vertical movement is a page scroll, not a slide.
      if (Math.abs(dx) < DRAG_START || Math.abs(dx) < Math.abs(event.clientY - start.y)) return;
      start.active = true;
      suppressClick.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      setDragging(true);
    }
    const pastEdge = (current === 0 && dx > 0) || (current === maxIndex && dx < 0);
    setOffset(pastEdge ? dx * EDGE_RESISTANCE : dx);
  }

  function onPointerEnd(event: PointerEvent<HTMLDivElement>) {
    const start = press.current;
    if (!start || start.id !== event.pointerId) return;
    press.current = null;
    if (!start.active) return;
    if (event.type === "pointerup") {
      const dx = event.clientX - start.x;
      const moved = Math.abs(dx) / (event.currentTarget.clientWidth / visible);
      if (moved > DRAG_COMMIT) goTo(current - Math.sign(dx) * Math.max(1, Math.round(moved)));
    }
    setOffset(0);
    setDragging(false);
  }

  return {
    visible,
    current,
    maxIndex,
    dragging,
    goTo,
    trackTransform: `translate3d(calc(${-current * (100 / visible)}% + ${offset}px), 0, 0)`,
    viewport: {
      onPointerDown,
      onPointerMove,
      onPointerUp: onPointerEnd,
      onPointerCancel: onPointerEnd,
      onDragStart: (event: DragEvent<HTMLDivElement>) => event.preventDefault(),
      onClickCapture: (event: MouseEvent<HTMLDivElement>) => {
        // A drag that ends over a card must not open its link.
        if (!suppressClick.current) return;
        suppressClick.current = false;
        event.preventDefault();
        event.stopPropagation();
      },
      onFocusCapture: (event: FocusEvent<HTMLDivElement>) => {
        // Tabbing to a card that is off-screen brings it into view.
        event.currentTarget.scrollLeft = 0;
        const slide = (event.target as HTMLElement).closest<HTMLElement>("[data-slide]");
        if (!slide) return;
        const focused = Number(slide.dataset.slide);
        if (focused < current) goTo(focused);
        else if (focused > current + visible - 1) goTo(focused - visible + 1);
      },
    },
  };
}
