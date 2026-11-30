import { NextResponse } from "next/server";
import { BRANCH, findClass, isGender, isHostel } from "@/content/admissionData";
import { ATTRIBUTION_KEYS, EMAIL_RE, EMPTY_ATTRIBUTION, EMPTY_LOCATION, LEAD_API_ERROR, MOBILE_RE, buildLeadPayload, isAllowedEmailDomain, normalizeMobile, type Attribution } from "@/lib/lead";

/**
 * Admissions enquiry endpoint at /api/enquiry, adapted from the DPS Nacharam
 * landing pages (dpsnacharam-lps/src/app/api/enquiry/route.ts).
 *
 * Validates the lead with the same rules as the form, builds the
 * DigitalCaampus request body (src/lib/lead.ts) and forwards it server-side,
 * so DC_AUTH_TOKEN never reaches the browser. The class is checked against
 * the Nacharam class table (src/content/admissionData.ts): this page offers
 * every curriculum, so any class in the table is accepted. Any 2xx from the
 * lead API means accepted; anything else is passed back with its status and
 * body so the form can log it.
 *
 * Differences from the landing pages' route: no per-page curriculum check, no
 * `email=no` / `parentName=no` defaults (both fields are always required
 * here), and no visitor location (the page does not ask for it).
 *
 * Environment (see .env.example):
 *   DC_API_URL           POST endpoint of the DigitalCaampus lead API
 *   DC_AUTH_TOKEN        value for the body's "AuthToken"
 *   TURNSTILE_SECRET_KEY Cloudflare Turnstile secret. When set, every lead must
 *                        carry a valid token; when unset the check is skipped
 *                        with a warning.
 */

const NAME_RE = /^[A-Za-z][A-Za-z .'-]{1,59}$/;

const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

const TAG = "[enquiry]";

function clean(value: unknown, max = 200) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function bad(error: string, status = 422) {
  return NextResponse.json({ ok: false, error }, { status });
}

/** The visitor's IP for Turnstile, when a proxy or Cloudflare passes it on. */
function clientIp(request: Request) {
  return request.headers.get("cf-connecting-ip") || request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "";
}

let warnedNoTurnstile = false;

/**
 * Verifies the Turnstile token with Cloudflare. Returns "" when it passes, or
 * a short reason. Without TURNSTILE_SECRET_KEY the check is skipped;
 * production logs a warning once so a missing secret is noticed.
 */
async function verifyTurnstile(token: string, ip: string): Promise<string> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    if (!warnedNoTurnstile) {
      warnedNoTurnstile = true;
      (process.env.NODE_ENV === "production" ? console.error : console.info)(`${TAG} TURNSTILE_SECRET_KEY is not set; leads are accepted without the Turnstile check`);
    }
    return "";
  }
  if (!token) return "missing-token";
  try {
    const res = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, response: token, ...(ip ? { remoteip: ip } : {}) }),
      signal: AbortSignal.timeout(10_000),
    });
    const data = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    if (data.success) return "";
    return data["error-codes"]?.join(",") || `http-${res.status}`;
  } catch (err) {
    return `unreachable: ${err instanceof Error ? err.message : String(err)}`;
  }
}

/** Attribution as captured in the browser; anything missing is an empty string. */
function readAttribution(value: unknown): Attribution {
  const src = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
  const out = { ...EMPTY_ATTRIBUTION };
  for (const key of ATTRIBUTION_KEYS) out[key] = clean(src[key], key === "utm_campaign" ? 150 : 200);
  return out;
}

export async function POST(request: Request): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return bad("Invalid request", 400);
  }

  // Honeypot: bots fill the hidden "website" field, people don't.
  if (clean(body.website)) {
    return NextResponse.json({ ok: true });
  }

  const studentName = clean(body.studentName, 60);
  const parentName = clean(body.parentName, 60);
  const email = clean(body.email, 120);
  const mobileNumber = normalizeMobile(clean(body.mobileNumber, 30));
  // The form sends a number; a string is accepted too.
  const classId = Number(typeof body.classId === "number" ? body.classId : clean(body.classId, 10));
  const gender = clean(body.gender, 10);

  if (!NAME_RE.test(studentName)) return bad("Please enter a valid student name.");
  if (!NAME_RE.test(parentName)) return bad("Please enter a valid parent name.");
  if (!EMAIL_RE.test(email)) return bad("Invalid email format.");
  if (!isAllowedEmailDomain(email)) return bad("Given email domain is not allowed.");
  if (!MOBILE_RE.test(mobileNumber)) return bad("Please enter a valid 10-digit mobile number.");
  const cls = findClass(classId);
  if (!cls) return bad("Please select the curriculum, admission type and grade.");
  // Gender goes only with hostel enquiries; respect any class-specific gender restriction.
  if (isHostel(cls.admissionTypeId)) {
    if (!isGender(gender)) return bad("Gender is required.");
    if (cls.gender && cls.gender !== gender) return bad("Please select the grade again.");
  } else if (gender) {
    return bad("Gender applies to hostel enquiries only.");
  }

  // Cloudflare Turnstile: the token is single-use, so it is checked once the fields are known to be valid.
  const turnstileFailure = await verifyTurnstile(clean(body.turnstileToken, 4096), clientIp(request));
  if (turnstileFailure) {
    console.warn(`${TAG} turnstile rejected`, turnstileFailure);
    return bad("We could not verify your browser. Please try again, or call us instead.", 403);
  }

  const url = process.env.DC_API_URL;
  const authToken = process.env.DC_AUTH_TOKEN ?? "";
  const payload = buildLeadPayload(
    {
      studentName,
      fatherName: parentName,
      email,
      mobileNumber,
      classId: cls.classId,
      ...(isHostel(cls.admissionTypeId) && isGender(gender) ? { gender } : {}),
      attribution: readAttribution(body.attribution),
      location: { ...EMPTY_LOCATION },
    },
    authToken,
  );

  if (!url || !authToken) {
    const redacted = { ...payload, AuthToken: "***" };
    if (process.env.NODE_ENV === "production") {
      console.error(`${TAG} DC_API_URL / DC_AUTH_TOKEN are not set; lead not delivered`, JSON.stringify(redacted));
      return bad("The enquiry service is not configured. Please call us instead.", 503);
    }
    console.info(`${TAG} (dev, DC_API_URL / DC_AUTH_TOKEN not set) would send:`, JSON.stringify(redacted));
    return NextResponse.json({ ok: true });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15_000),
    });
    const text = await res.text();
    if (!res.ok) {
      console.error(`${TAG} lead API responded ${res.status}:`, text.slice(0, 500));
      return NextResponse.json({ ok: false, error: LEAD_API_ERROR, upstreamStatus: res.status, upstreamBody: text.slice(0, 500) }, { status: 502 });
    }
    console.info(`${TAG} delivered`, JSON.stringify({ branchId: BRANCH.id, classId: cls.classId, gender: payload.gender ?? null, source: clean(body.source, 10), page: clean(body.page, 300) }));
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(`${TAG} lead API unreachable`, err instanceof Error ? err.message : err);
    return bad("We could not reach the enquiry service. Please try again later.", 502);
  }
}
