/**
 * Campaign parameters a lead is attributed to (utm_source, utm_medium,
 * utm_campaign, gclid, fbclid). Read from the address the visitor lands on
 * and kept in sessionStorage, so they still reach the CRM if the visitor
 * moves to another page, or the URL is cleaned, before enquiring.
 * Captured on every page load by LeadBootstrap (src/app/layout.tsx).
 */
import { ATTRIBUTION_KEYS, EMPTY_ATTRIBUTION, type Attribution } from "./lead";

const STORAGE_KEY = "leadAttribution";

function readStored(): Partial<Attribution> {
  try {
    return (JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "null") as Partial<Attribution> | null) ?? {};
  } catch {
    return {};
  }
}

/** A URL carrying any of the parameters replaces what was stored: it is a new campaign visit. */
export function captureLeadAttribution(): void {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const fromUrl: Partial<Attribution> = {};
  for (const key of ATTRIBUTION_KEYS) {
    const value = params.get(key)?.trim();
    if (value) fromUrl[key] = value;
  }
  if (Object.keys(fromUrl).length === 0) return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(fromUrl));
  } catch {
    // Storage blocked: the current URL is still read at submit time.
  }
}

/** The stored attribution, with empty strings for anything missing. */
export function getLeadAttribution(): Attribution {
  if (typeof window === "undefined") return { ...EMPTY_ATTRIBUTION };
  captureLeadAttribution();
  const stored = readStored();
  return Object.fromEntries(ATTRIBUTION_KEYS.map((key) => [key, stored[key] || ""])) as Attribution;
}
