/**
 * The thank-you page (/thank-you/). After the CRM accepts a lead the enquiry
 * form leaves a note here and opens the page with a full page load, so Tag
 * Manager sees a real page view of the thank-you URL. The page reads the note
 * once: the conversion event fires for a real enquiry only, never on a reload
 * or a direct visit. Adapted from dpsnacharam-lps/src/lib/thankYou.ts; the
 * note holds the curriculum, which names the event (src/lib/gtm.ts).
 */

const KEY = "lp-thank-you";

type Pending = { curriculumId: number };

/** Trailing slash: the static export serves the page from thank-you/index.html (next.config.ts). */
export const THANK_YOU_PATH = "/thank-you/";

/** Remembers the accepted enquiry for the thank-you page; false when storage is unavailable. */
export function rememberThankYou(curriculumId: number): boolean {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ curriculumId } satisfies Pending));
    return true;
  } catch {
    return false;
  }
}

/** The enquiry waiting for the thank-you page, removed as it is read; null on a reload or direct visit. */
export function takeThankYou(): Pending | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    sessionStorage.removeItem(KEY);
    const pending = JSON.parse(raw) as Partial<Pending> | null;
    return pending && typeof pending.curriculumId === "number" ? { curriculumId: pending.curriculumId } : null;
  } catch {
    return null;
  }
}
