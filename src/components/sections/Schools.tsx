"use client";

import Image from "next/image";
import { containerLg, eyebrow, heading, section, sectionHead } from "@/lib/ui";
import { useCarousel } from "@/lib/useCarousel";

// Web-sized copies of the photos in public/assets/images/buildings (originals are kept beside them).
const SCHOOLS: { name: string; url: string; image: string; position?: string }[] = [
  { name: "DPS Nacharam", url: "https://dpsnacharam.in/", image: "dpsnacharam.webp" },
  { name: "DPS Nadergul", url: "https://www.dpsnadergul.in/", image: "dpsnadergul.webp" },
  { name: "DPS Aerocity", url: "https://dpsaerocity.in/", image: "dpsaerocity.webp" },
  { name: "DPS Mahendra Hills", url: "https://dpsmahendrahills.in/", image: "dpsmahendrahills.webp", position: "object-left" },
  { name: "DPS Santosh Nagar", url: "https://dpssantoshnagar.in/", image: "dpssantoshnagar.webp" },
];

// Must stay in step with the slide widths set in the class names below.
function getVisibleCount() {
  if (window.innerWidth <= 576) return 1;
  if (window.innerWidth <= 991) return 2;
  return 3;
}

const navButton =
  "absolute top-[calc(50%-13px)] z-[2] grid size-[46px] -translate-y-1/2 place-items-center rounded-full bg-green text-[16px] text-white shadow-[0_8px_20px_rgb(12_46_24/0.25)] ring-4 ring-white transition-[background-color,opacity] duration-200 hover:bg-navy2 disabled:pointer-events-none disabled:opacity-0 max-sm:size-10 max-sm:text-[14px]";

export default function Schools() {
  const { current, maxIndex, dragging, goTo, trackTransform, viewport } = useCarousel(SCHOOLS.length, getVisibleCount, 3);

  return (
    <section className={`${section} bg-cream`} id="schools">
      <div className={containerLg}>
        <div className={sectionHead}>
          <div className={eyebrow}>Our Schools</div>
          <h2 className={heading}>Five Campuses. One Future-Ready Learning Experience.</h2>
        </div>
        <div className="relative" role="group" aria-roledescription="carousel" aria-label="Our Schools">
          <button
            type="button"
            aria-label="Previous schools"
            disabled={current === 0}
            onClick={() => goTo(current - 1)}
            className={`${navButton} -left-[23px] max-xl:left-2`}
          >
            <i className="fa-solid fa-chevron-left" aria-hidden="true" />
          </button>
          {/* Negative margin cancels the slides' side padding; vertical padding leaves room for the card shadows. */}
          <div
            className={`-mx-[7px] touch-pan-y select-none overflow-hidden py-5 ${
              dragging ? "cursor-grabbing [&_a]:cursor-grabbing" : ""
            }`}
            {...viewport}
          >
            <div
              className={`flex will-change-transform motion-reduce:transition-none ${
                dragging ? "" : "transition-transform duration-500 ease-[cubic-bezier(.22,.61,.36,1)]"
              }`}
              style={{ transform: trackTransform }}
            >
              {SCHOOLS.map((school, slide) => (
                <div
                  key={school.name}
                  data-slide={slide}
                  className="max-w-[33.333%] flex-[0_0_33.333%] px-[7px] max-lg:max-w-[50%] max-lg:basis-1/2 max-sm:max-w-full max-sm:basis-full"
                >
                  <a
                    href={school.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    draggable={false}
                    aria-label={`${school.name} – visit website`}
                    className="group relative block aspect-[3/2] overflow-hidden rounded-[24px] bg-mint-100 shadow-[0_8px_24px_rgb(12_46_24/0.08)] transition-shadow duration-300 hover:shadow-[0_14px_30px_rgb(12_46_24/0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sun"
                  >
                    <Image
                      src={`/assets/images/buildings/${school.image}`}
                      alt={`${school.name} campus`}
                      fill
                      draggable={false}
                      sizes="(max-width: 576px) 100vw, (max-width: 991px) 50vw, 33vw"
                      className={`object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${school.position ?? ""}`}
                    />
                    {/* Clear over the building, deep green only behind the name. */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_46_23/0)_45%,rgb(10_46_23/0.55)_75%,rgb(10_46_23/0.88)_100%)]"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 max-sm:p-4">
                      <h3 className="font-heading text-[22px] font-bold leading-[1.15] tracking-[-0.02em] text-white lg:text-[24px]">
                        {school.name}
                      </h3>
                      <span className="grid size-11 flex-none place-items-center rounded-full bg-sun text-[17px] text-navy transition-colors duration-200 group-hover:bg-sun-dark">
                        <i className="fa-solid fa-globe" aria-hidden="true" />
                      </span>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>
          <button
            type="button"
            aria-label="Next schools"
            disabled={current === maxIndex}
            onClick={() => goTo(current + 1)}
            className={`${navButton} -right-[23px] max-xl:right-2`}
          >
            <i className="fa-solid fa-chevron-right" aria-hidden="true" />
          </button>
          <div className="flex justify-center gap-2">
            {Array.from({ length: maxIndex + 1 }, (_, dot) => (
              <button
                key={dot}
                type="button"
                aria-label={`Schools ${dot + 1}`}
                aria-current={dot === current}
                onClick={() => goTo(dot)}
                className={`h-2.5 rounded-full transition-[width,background-color,opacity] duration-300 ${
                  dot === current ? "w-6 bg-sun opacity-100" : "w-2.5 bg-green opacity-25"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
