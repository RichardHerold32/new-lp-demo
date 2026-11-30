"use client";

import Image from "next/image";
import { useCarousel } from "@/lib/useCarousel";

// The sports gallery of the DPS Nacharam CBSE landing page, as added to public/assets/images/life.
// The cards are portrait, so `position` keeps the player in frame where they stand off-centre in the photo.
const SPORTS = [
  { label: "Cricket", file: "cricket.webp", alt: "Students batting and keeping wicket in the cricket nets", position: "" },
  { label: "Football", file: "football.webp", alt: "A student striking a football on the field", position: "" },
  { label: "Basketball", file: "basketball.webp", alt: "Students playing basketball on the outdoor court", position: "object-[45%_50%]" },
  { label: "Swimming", file: "swimming.webp", alt: "A student swimming butterfly stroke in the school pool", position: "" },
  { label: "Swim training", file: "swim.webp", alt: "Students with kickboards at the edge of the pool", position: "" },
  { label: "Skating", file: "skating.webp", alt: "Students skating on the school rink", position: "object-[10%_50%]" },
  { label: "Badminton", file: "badminton.webp", alt: "A student reaching for a shot on the badminton court", position: "" },
  { label: "Rifle shooting", file: "rifle_shooting.webp", alt: "Students practising rifle shooting", position: "object-[24%_50%]" },
  { label: "Athletics", file: "athletics.webp", alt: "Students at the start line on the athletics field", position: "" },
  { label: "Volleyball", file: "vollyball.webp", alt: "A student leaping for the ball on the volleyball court", position: "" },
  { label: "Chess", file: "Chess_.webp", alt: "A student making a move in a chess game", position: "object-[8%_50%]" },
  { label: "Taekwondo", file: "Taekwando_.webp", alt: "Students practising taekwondo on the school ground", position: "object-[15%_50%]" },
  { label: "Tennis", file: "Tennis_.webp", alt: "A student playing tennis", position: "object-[45%_50%]" },
];

// Must stay in step with the slide widths set in the class names below.
function getVisibleCount() {
  if (window.innerWidth <= 576) return 2;
  if (window.innerWidth <= 1199) return 3;
  return 4;
}

const navButton =
  "grid size-[42px] flex-none place-items-center rounded-full bg-green text-[15px] text-white transition-[background-color,opacity] duration-200 hover:bg-navy2 disabled:pointer-events-none disabled:opacity-30 max-sm:size-9 max-sm:text-[13px]";

export default function LifeSports() {
  const { visible, current, maxIndex, dragging, goTo, trackTransform, viewport } = useCarousel(
    SPORTS.length,
    getVisibleCount,
    4,
  );

  return (
    <div className="mt-10 max-sm:mt-8" role="group" aria-roledescription="carousel" aria-label="Sports at DPS">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span className="grid h-[52px] flex-none place-items-center rounded-[14px] bg-sun px-3 font-heading text-[22px] font-bold tracking-[-0.02em] text-navy max-sm:h-11 max-sm:text-[18px]">
            20+
          </span>
          <h3 className="reveal font-heading text-[16px] font-bold leading-[1.25] tracking-[-0.01em] text-navy sm:text-[20px] lg:text-[24px]">
            Over 20 Sports. Professional Coaching. Opportunities to Compete.
          </h3>
        </div>
        <div className="flex flex-none gap-2">
          <button
            type="button"
            aria-label="Previous sports"
            disabled={current === 0}
            onClick={() => goTo(current - 1)}
            className={navButton}
          >
            <i className="fa-solid fa-chevron-left" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next sports"
            disabled={current === maxIndex}
            onClick={() => goTo(current + 1)}
            className={navButton}
          >
            <i className="fa-solid fa-chevron-right" aria-hidden="true" />
          </button>
        </div>
      </div>
      {/* Negative margin cancels the slides' side padding. */}
      <div
        className={`-mx-[6px] mt-4 touch-pan-y select-none overflow-hidden lg:-mx-2 ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        {...viewport}
      >
        <div
          className={`flex will-change-transform motion-reduce:transition-none ${
            dragging ? "" : "transition-transform duration-500 ease-[cubic-bezier(.22,.61,.36,1)]"
          }`}
          style={{ transform: trackTransform }}
        >
          {SPORTS.map((sport, slide) => (
            <div
              key={sport.file}
              data-slide={slide}
              className="max-w-[50%] flex-[0_0_50%] px-[6px] sm:max-w-[33.333%] sm:flex-[0_0_33.333%] lg:px-2 xl:max-w-[25%] xl:flex-[0_0_25%]"
            >
              <figure className="group relative aspect-[4/5] overflow-hidden rounded-[20px] bg-mint-100">
                <Image
                  src={`/assets/images/life/${sport.file}`}
                  alt={sport.alt}
                  fill
                  draggable={false}
                  sizes="(max-width: 576px) 50vw, (max-width: 1199px) 33vw, 25vw"
                  className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] ${sport.position}`}
                />
                {/* Clear over the photo, deep green only behind the label. */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_46_23/0)_55%,rgb(10_46_23/0.5)_80%,rgb(10_46_23/0.85)_100%)]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 font-heading text-[15px] font-bold leading-[1.2] tracking-[-0.01em] text-white sm:text-[18px] lg:p-5 lg:text-[20px]">
                  {sport.label}
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>
      {/* Progress: the thumb is as wide as the share of cards in view. */}
      <div className="mx-auto mt-5 h-1 w-full max-w-[220px] overflow-hidden rounded-full bg-green/15" aria-hidden="true">
        <div
          className="h-full rounded-full bg-sun transition-[margin-left] duration-500 ease-[cubic-bezier(.22,.61,.36,1)] motion-reduce:transition-none"
          style={{
            width: `${(visible / SPORTS.length) * 100}%`,
            marginLeft: `${(current / SPORTS.length) * 100}%`,
          }}
        />
      </div>
    </div>
  );
}
