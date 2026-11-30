/**
 * DigitalCaampus lead: the request body, the registration link and the
 * validation rules shared by the enquiry forms (browser) and /api/enquiry
 * (server). Mirrors utils/digitalCaampusLead.js on dpsnacharam.in.
 * Nothing here touches window or process.env.
 */
import type { Gender } from "@/content/admissionData";

export const SCHOOL_NAME = "DPS Nacharam";
/** Default for CBSE, Cambridge and Early Years enquiries whose URL explicitly hides the email field. */
export const DEFAULT_LEAD_EMAIL = "noemail@gmail.com";
/** Default for CBSE, Cambridge and Early Years enquiries with `parentName=no`. */
export const DEFAULT_LEAD_PARENT_NAME = "parentname";

/** Shown when the lead API answers with a non-2xx status. */
export const LEAD_API_ERROR = "Something went wrong. Please try again.";
/** Shown when the request could not be made at all. */
export const LEAD_NETWORK_ERROR = "An error occurred. Please try again later.";

/* ---- Validation ---------------------------------------------------------- */

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

export const ALLOWED_EMAIL_DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "rediffmail.com",
  "outlook.com",
  "hotmail.com",
  "icloud.com",
  "live.com",
  "ymail.com",
  "rocketmail.com",
  "aol.com",
  "protonmail.com",
  "zoho.com",
  "zohomail.com",
  "mail.com",
  "gmx.com",
  "fastmail.com",
];

export const ALLOWED_EMAIL_TLDS = [".edu", ".ac.in", ".gov.in", ".nic.in"];

/** True when the address uses one of the allowed mail providers or ends with an allowed institutional suffix. */
export function isAllowedEmailDomain(email: string): boolean {
  const domain = email.trim().toLowerCase().split("@")[1] ?? "";
  if (!domain) return false;
  return ALLOWED_EMAIL_DOMAINS.includes(domain) || ALLOWED_EMAIL_TLDS.some((tld) => domain.endsWith(tld));
}

/** An Indian mobile number: 10 digits, starting with 6 to 9. */
export const MOBILE_RE = /^[6-9]\d{9}$/;

/** Strips everything but digits and keeps the last 10, so a country code (+91, 0091) drops off. */
export function normalizeMobile(raw: string): string {
  return String(raw).replace(/\D/g, "").slice(-10);
}

/* ---- Attribution and location -------------------------------------------- */

export type Attribution = { utm_source: string; utm_medium: string; utm_campaign: string; gclid: string; fbclid: string };
export type LeadLocation = { latitude: string; longitude: string; city: string };

export const ATTRIBUTION_KEYS: (keyof Attribution)[] = ["utm_source", "utm_medium", "utm_campaign", "gclid", "fbclid"];
export const EMPTY_ATTRIBUTION: Attribution = { utm_source: "", utm_medium: "", utm_campaign: "", gclid: "", fbclid: "" };
export const EMPTY_LOCATION: LeadLocation = { latitude: "", longitude: "", city: "" };

/* ---- Request body -------------------------------------------------------- */

export type LeadInput = {
  studentName: string;
  fatherName: string;
  email: string;
  /** Any format; reduced to the last 10 digits. */
  mobileNumber: string;
  classId: number;
  /** Hostel enquiries only; day scholars send no gender key at all. */
  gender?: Gender;
  attribution: Attribution;
  location: LeadLocation;
};

export type LeadPayload = {
  AuthToken: string;
  Source: "Website";
  studentName: string;
  email: string;
  mobileNumber: string;
  classId: number;
  gender?: Gender;
  leadChannelId: 1;
  /** The landing URL's utm_source: a number when it is digits (?utm_source=3 → 3), else the text; 1 without one. */
  leadSourceId: number | string;
  leadMedium: string;
  leadCampaignName: string;
  fatherName: string;
  leadLatitude: string;
  leadLongitude: string;
  leadCity: string;
  customValues: { gclid: string; fbclid: string };
};

/** The JSON body the lead API expects (keys and casing exactly). */
export function buildLeadPayload(input: LeadInput, authToken: string): LeadPayload {
  const { attribution, location } = input;
  return {
    AuthToken: authToken,
    Source: "Website",
    studentName: input.studentName,
    email: input.email,
    mobileNumber: normalizeMobile(input.mobileNumber),
    classId: Number(input.classId),
    // Spread so the key is absent (not undefined/null) for day scholars.
    ...(input.gender ? { gender: input.gender } : {}),
    leadChannelId: 1,
    // The CRM refuses a lead without leadSourceId; no leadSourceName is sent.
    leadSourceId: !attribution.utm_source ? 1 : /^\d+$/.test(attribution.utm_source) ? Number(attribution.utm_source) : attribution.utm_source,
    leadMedium: attribution.utm_medium,
    leadCampaignName: attribution.utm_campaign,
    fatherName: input.fatherName,
    leadLatitude: location.latitude,
    leadLongitude: location.longitude,
    leadCity: location.city,
    customValues: {
      gclid: attribution.gclid,
      fbclid: attribution.fbclid,
    },
  };
}
