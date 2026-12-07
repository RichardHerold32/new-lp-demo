/**
 * Duplicate guard: the phone numbers and emails of leads this browser has
 * already sent, kept in localStorage under the same keys as dpsnacharam.in
 * (submittedMobileNumbers / submittedEmails). A number or email is added
 * only after the CRM accepted the lead, so a failed attempt can be retried.
 */
import { normalizeMobile } from "./lead";

const MOBILES_KEY = "submittedMobileNumbers";
const EMAILS_KEY = "submittedEmails";

export const DUPLICATE_PHONE_MESSAGE = "An enquiry has already been submitted with this phone number. Please use a different phone number.";
export const DUPLICATE_EMAIL_MESSAGE = "An enquiry has already been submitted with this email. Please use a different email.";

function readList(key: string): string[] {
  try {
    const list = JSON.parse(localStorage.getItem(key) ?? "null") as unknown;
    return Array.isArray(list) ? list.map(String) : [];
  } catch {
    return [];
  }
}

function writeList(key: string, list: string[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    // Storage blocked: nothing to remember.
  }
}

/** Messages for the fields that repeat an earlier enquiry from this browser; empty when neither does. */
export function findDuplicateLead(mobileNumber: string, email?: string): { phone?: string; email?: string } {
  if (typeof window === "undefined") return {};
  const result: { phone?: string; email?: string } = {};
  const mobile = normalizeMobile(mobileNumber);
  if (mobile && readList(MOBILES_KEY).some((m) => normalizeMobile(m) === mobile)) result.phone = DUPLICATE_PHONE_MESSAGE;
  const address = email?.trim().toLowerCase();
  if (address && readList(EMAILS_KEY).some((e) => e.trim().toLowerCase() === address)) result.email = DUPLICATE_EMAIL_MESSAGE;
  return result;
}

/** Call once the CRM has accepted the lead. */
export function rememberSubmittedLead(mobileNumber: string, email?: string): void {
  if (typeof window === "undefined") return;
  writeList(MOBILES_KEY, [...readList(MOBILES_KEY), normalizeMobile(mobileNumber)]);
  const address = email?.trim();
  if (address) writeList(EMAILS_KEY, [...readList(EMAILS_KEY), address]);
}
