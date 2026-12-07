/**
 * Sends an enquiry to the lead endpoint in NEXT_PUBLIC_ENQUIRY_URL (for
 * example the DPS Nacharam landing pages' lead gateway, which checks it and
 * forwards it to the CRM; the extra fields below are the ones it expects).
 * Adapted from dpsnacharam-lps/src/lib/submitLead.ts.
 *
 * Demo mode: the site is a static export with no server of its own, so
 * without NEXT_PUBLIC_ENQUIRY_URL nothing is sent. The enquiry is logged to
 * the browser console and treated as accepted, so the form opens the
 * thank-you page. The server route that forwarded leads to the CRM
 * (src/app/api/enquiry/route.ts) was removed for the static build; it is in
 * the git history (commit b0d93bf) if a server deployment is needed later.
 *
 * The lead's attribution comes from sessionStorage (captured on page load by
 * LeadBootstrap). This page does not ask for the visitor's location, so the
 * location fields go out empty. A refusal is logged to the console with its
 * status and reason; a failed request is reported as a network error.
 */
import type { Gender } from "@/content/admissionData";
import { EMPTY_LOCATION, LEAD_API_ERROR, LEAD_NETWORK_ERROR } from "./lead";
import { getLeadAttribution } from "./leadAttribution";

/** The lead endpoint; empty = demo mode. Inlined at build time. */
const ENQUIRY_ROUTE = process.env.NEXT_PUBLIC_ENQUIRY_URL || "";

/**
 * The landing page whose form offers the same three curricula as this one
 * (dpsnacharam-lps/src/content/programs.ts). The built-in route ignores it;
 * the lead gateway uses it to decide which classes it accepts.
 */
const PROGRAM = "cbse";

export type LeadFormInput = {
  studentName: string;
  parentName: string;
  email: string;
  /** Any format; the last 10 digits are sent. */
  mobileNumber: string;
  classId: number;
  /** Hostel enquiries only. */
  gender?: Gender;
};

/** Extra fields the route (or the gateway) uses: bot checks and logging. */
export type LeadRouteMeta = {
  turnstileToken: string;
  /** The honeypot field's value; bots fill it, people don't. */
  website: string;
  /** Where on the page the form sits: the hero card or the popup. */
  source: "hero" | "cta";
  page: string;
};

/** `demo`: nothing was sent (no lead endpoint configured). */
export type SubmitLeadResult = { ok: true; demo: boolean } | { ok: false; message: string };

type RouteReply = { ok?: boolean; error?: string; upstreamStatus?: number; upstreamBody?: string };

export async function submitLead(input: LeadFormInput, meta: LeadRouteMeta): Promise<SubmitLeadResult> {
  const attribution = getLeadAttribution();

  if (!ENQUIRY_ROUTE) {
    console.info("[enquiry] demo mode, nothing sent:", { ...input, attribution });
    return { ok: true, demo: true };
  }

  let response: Response;
  let reply: RouteReply = {};
  try {
    response = await fetch(ENQUIRY_ROUTE, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ ...input, attribution, location: EMPTY_LOCATION, ...meta, program: PROGRAM }),
    });
    reply = (await response.json().catch(() => ({}))) as RouteReply;
  } catch (err) {
    console.error("Enquiry request failed:", err);
    return { ok: false, message: LEAD_NETWORK_ERROR };
  }
  if (response.ok && reply.ok) return { ok: true, demo: false };
  if (reply.upstreamStatus !== undefined) {
    // The lead API refused the lead; the route passes its status and body on.
    console.error(`Lead API responded ${reply.upstreamStatus}:`, reply.upstreamBody ?? "");
    return { ok: false, message: LEAD_API_ERROR };
  }
  // The route itself refused the request (validation, Turnstile, missing configuration).
  console.error(`Enquiry route responded ${response.status}:`, reply.error ?? "");
  return { ok: false, message: reply.error || LEAD_API_ERROR };
}
