"use client";

import { useEffect } from "react";

/**
 * Fade-up text: marks every `.reveal` element as revealed the first time it scrolls into view. The styles
 * are in globals.css; the hidden starting state applies only where scripts run and the visitor has not asked
 * for reduced motion, so the text is always readable otherwise. Mounted once per page. Renders nothing.
 */
export function RevealOnScroll() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    // A data attribute, not a class: React never rewrites it when a component re-renders.
    const show = (el: HTMLElement) => {
      el.dataset.revealed = "true";
    };
    if (!("IntersectionObserver" in window)) {
      elements.forEach(show);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          show(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      },
      // Start a little after the text enters the screen, so the movement is seen.
      { threshold: 0.2, rootMargin: "0px 0px -6% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
