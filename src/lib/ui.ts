// Shared class strings for the layout primitives repeated across sections.
// The type styles follow the DPS Nacharam CBSE landing page (cbse-h2, cbse-h3, cbse-lead, cbse-text).

export const containerLg =
  "mx-auto w-full px-3 lg:max-w-[960px] xl:max-w-[1140px] 2xl:max-w-[1320px]";

export const containerXl = "mx-auto w-full px-3 xl:max-w-[1140px] 2xl:max-w-[1320px]";

export const section = "py-8 max-sm:py-[25px]";

export const sectionHead = "mb-[17px] text-center";

// `reveal` is the fade-up text effect (globals.css, RevealOnScroll); `reveal-1` / `reveal-2` stagger the lines.

/** Section title. */
export const eyebrow =
  "reveal mb-3 font-heading text-[32px] font-bold leading-[1.06] tracking-[-0.03em] text-navy lg:text-[52px]";

/** Line under a section title. */
export const heading = "reveal reveal-1 mb-3 text-[17px] leading-[1.6] text-muted lg:text-[20px] lg:leading-[1.55]";

export const intro = "reveal reveal-2 mx-auto max-w-[760px] text-[16px] leading-[1.6] text-muted lg:text-[17px] lg:leading-[28px]";

/** Card title. */
export const cardTitle =
  "font-heading text-[20px] font-bold leading-[1.3] tracking-[-0.005em] text-navy lg:text-[19px]";

/** Body paragraph. */
export const bodyText = "text-[16px] leading-[1.6] text-muted lg:text-[17px] lg:leading-[28px]";

export const iconGold = "bg-sand text-navy";

export const iconBlue = "bg-mint-100 text-green";

export const videoFrame = "block aspect-video h-auto w-full border-0 bg-black";
