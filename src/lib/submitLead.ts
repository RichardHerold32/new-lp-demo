/**
 * Sends an enquiry to POST /api/enquiry on the page's own domain
 * (src/app/api/enquiry/route.ts), which checks it and forwards it to the CRM.
 * The browser never holds the CRM URL or token. Adapted from
 * dpsnacharam-lps/src/lib/submitLead.ts.
 *
 * NEXT_PUBLIC_ENQUIRY_URL can point the form at the landing pages' lead
 * gateway instead; the extra fields below are the ones that gateway expects.
 *
 * The lead's attribution comes from sessionStorage (captured on page load by
 * LeadBootstrap). This page does not ask for the visitor's location, so the
 * location fields go out empty. A refusal is logged to the console with its
 * status and reason; a failed request is reported as a network error.
 */
import type { Gender } from "@/content/admissionData";
import { EMPTY_LOCATION, LEAD_API_ERROR, LEAD_NETWORK_ERROR } from "./lead";
import { getLeadAttribution } from "./leadAttribution";

const ENQUIRY_ROUTE = process.env.NEXT_PUBLIC_ENQUIRY_URL || "/api/enquiry";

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

export type SubmitLeadResult = { ok: true } | { ok: false; message: string };

type RouteReply = { ok?: boolean; error?: string; upstreamStatus?: number; upstreamBody?: string };

export async function submitLead(input: LeadFormInput, meta: LeadRouteMeta): Promise<SubmitLeadResult> {
  const attribution = getLeadAttribution();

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
  if (response.ok && reply.ok) return { ok: true };
  if (reply.upstreamStatus !== undefined) {
    // The lead API refused the lead; the route passes its status and body on.
    console.error(`Lead API responded ${reply.upstreamStatus}:`, reply.upstreamBody ?? "");
    return { ok: false, message: LEAD_API_ERROR };
  }
  // The route itself refused the request (validation, Turnstile, missing configuration).
  console.error(`Enquiry route responded ${response.status}:`, reply.error ?? "");
  return { ok: false, message: reply.error || LEAD_API_ERROR };
}
