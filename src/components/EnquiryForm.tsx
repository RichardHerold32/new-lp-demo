"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  DAY_SCHOLAR_ADMISSION_TYPE_ID,
  curriculumArray,
  getAdmissionTypesByCurriculum,
  getClassesBySelection,
} from "@/content/admissionData";
import { TurnstileError, useTurnstile } from "@/components/useTurnstile";
import { handleFormSubmitted } from "@/lib/gtm";
import { DEFAULT_LEAD_EMAIL, DEFAULT_LEAD_PARENT_NAME, LEAD_NETWORK_ERROR, MOBILE_RE, normalizeMobile } from "@/lib/lead";
import { findDuplicateLead, rememberSubmittedLead } from "@/lib/leadDuplicates";
import { submitLead } from "@/lib/submitLead";
import { THANK_YOU_PATH, rememberThankYou } from "@/lib/thankYou";

type EnquiryFormProps = {
  /** "banner": the hero card. "popup": inside the enquiry modal. */
  variant: "banner" | "popup";
  titleId?: string;
};

/** Field display, validation, and focus order. */
const FIELDS = ["studentName", "phone", "curriculumId", "classId"] as const;
type FieldName = (typeof FIELDS)[number];

type Values = Record<FieldName, string>;

type Option = { value: string; label: string };

const LABELS: Record<FieldName, string> = {
  studentName: "Student Name",
  phone: "Phone Number",
  curriculumId: "Curriculum",
  classId: "Grade",
};

const EMPTY: Values = { studentName: "", phone: "", curriculumId: "", classId: "" };

/** The Early Years page's wording for the CRM's Early Years class names (dpsnacharam-lps/src/content/programs.ts). */
const CLASS_LABELS: Record<string, string> = {
  "EY-1 (Nur)": "Nursery (age 3)",
  "EY-2 (PP1/LKG)": "LKG (age 4)",
  "EY-3 (PP2/UKG)": "UKG (age 5)",
};

const NAME_RE = /^[A-Za-z][A-Za-z .'-]*$/;

const CURRICULA: Option[] = curriculumArray
  .filter((c) => getAdmissionTypesByCurriculum(c.curriculumId).some((t) => t.admissionTypeId === DAY_SCHOLAR_ADMISSION_TYPE_ID))
  .map((c) => ({ value: String(c.curriculumId), label: c.curriculumName }));

function classesFor(curriculumId: string): Option[] {
  return getClassesBySelection(curriculumId, DAY_SCHOLAR_ADMISSION_TYPE_ID).map((c) => ({
    value: String(c.classId),
    label: CLASS_LABELS[c.className] ?? c.className,
  }));
}

/** Returns an error message for one field, or "" when it is valid. Same rules and wording as the landing pages. */
function validateField(name: FieldName, values: Values): string {
  const v = values[name].trim();
  switch (name) {
    case "studentName": {
      if (!v) return `${LABELS[name]} is required.`;
      if (v.length < 2) return "Name must be at least 2 characters.";
      if (v.length > 60) return "Name must be 60 characters or fewer.";
      if (!NAME_RE.test(v)) return "Use letters, spaces, apostrophes or hyphens only.";
      return "";
    }
    case "phone": {
      if (!v) return `${LABELS.phone} is required.`;
      if (!MOBILE_RE.test(normalizeMobile(v))) return "Phone number must be exactly 10 digits and start with a digit between 6 and 9, excluding the country code.";
      return "";
    }
    case "curriculumId":
    case "classId":
      return v ? "" : `${LABELS[name]} is required.`;
  }
}

const CHEVRON =
  "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%230c2e18' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m2 5 6 6 6-6'/%3e%3c/svg%3e\")";

const control =
  "block w-full min-h-[42px] appearance-none rounded-lg border bg-white px-3 py-1.5 text-[15px] leading-[1.5] text-ink outline-none transition-[color,border-color,box-shadow] duration-150 placeholder:text-muted focus:ring-2 disabled:cursor-not-allowed disabled:bg-cream disabled:text-muted";

const controlOk = "border-field focus:border-green focus:ring-green/15";
const controlError = "border-red-600 focus:border-red-600 focus:ring-red-600/15";

const selectBox = "bg-[length:16px_12px] bg-[position:right_12px_center] bg-no-repeat pr-9";

export default function EnquiryForm({ variant, titleId }: EnquiryFormProps) {
  const isPopup = variant === "popup";
  const prefix = isPopup ? "popup_" : "";
  const formRef = useRef<HTMLFormElement>(null);

  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // Invisible Cloudflare Turnstile; off unless NEXT_PUBLIC_TURNSTILE_SITE_KEY is set.
  const { containerRef: turnstileRef, getToken: getTurnstileToken } = useTurnstile();

  const classes = classesFor(values.curriculumId);

  function setValue(name: FieldName, value: string) {
    const next = { ...values, [name]: value };
    if (name === "curriculumId") next.classId = "";
    setValues(next);
    setSubmitError("");
    setErrors((prev) => {
      const updated = { ...prev };
      // A field already marked invalid is re-checked as the visitor corrects it.
      if (prev[name]) updated[name] = validateField(name, next) || undefined;
      if (name === "curriculumId") updated.classId = undefined;
      return updated;
    });
  }

  function onBlur(name: FieldName) {
    setErrors((prev) => ({ ...prev, [name]: validateField(name, values) || undefined }));
  }

  function focusField(name: FieldName) {
    formRef.current?.querySelector<HTMLElement>(`[name="${name}"]`)?.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const found: Partial<Record<FieldName, string>> = {};
    for (const name of FIELDS) {
      const message = validateField(name, values);
      if (message) found[name] = message;
    }
    setErrors(found);
    const firstInvalid = FIELDS.find((name) => found[name]);
    if (firstInvalid) {
      focusField(firstInvalid);
      return;
    }

    const mobileNumber = normalizeMobile(values.phone);
    const duplicate = findDuplicateLead(mobileNumber);
    if (duplicate.phone) {
      setErrors({ phone: duplicate.phone });
      focusField("phone");
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    try {
      const honeypot = (formRef.current?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
      // Runs the challenge now and returns a single-use token ("" when Turnstile is off).
      const turnstileToken = await getTurnstileToken();
      const result = await submitLead(
        {
          studentName: values.studentName.trim(),
          parentName: DEFAULT_LEAD_PARENT_NAME,
          email: DEFAULT_LEAD_EMAIL,
          mobileNumber,
          classId: Number(values.classId),
        },
        { turnstileToken, website: honeypot, source: isPopup ? "cta" : "hero", page: window.location.href },
      );
      if (!result.ok) {
        // The form stays filled in so the visitor can try again.
        setSubmitting(false);
        setSubmitError(result.message);
        return;
      }
      // Block repeat enquiries from this browser only once the lead is accepted (not in demo mode, so the
      // same test details can be used again).
      if (!result.demo) rememberSubmittedLead(mobileNumber);
      // The thank-you page opens with a full page load, so Tag Manager sees its URL; it pushes the conversion
      // event from the note left here. When storage is blocked the event is pushed now instead.
      const curriculumId = Number(values.curriculumId);
      if (!rememberThankYou(curriculumId)) handleFormSubmitted(curriculumId);
      // The button keeps showing "Submitting..." until the page changes.
      window.location.assign(THANK_YOU_PATH);
    } catch (err) {
      setSubmitting(false);
      if (err instanceof TurnstileError) {
        console.warn("[enquiry] turnstile:", err.message);
        setSubmitError("We could not verify your browser. Please try again, or call us instead.");
        return;
      }
      console.error("Submission error:", err);
      setSubmitError(LEAD_NETWORK_ERROR);
    }
  }

  // One message at a time under the button: a send failure, else the first invalid field.
  const firstError = FIELDS.map((name) => errors[name]).find(Boolean);
  const message = submitError || firstError || "";

  const fieldProps = (name: FieldName) => ({
    name,
    id: `${prefix}${name}`,
    required: true,
    "aria-label": LABELS[name],
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": errors[name] ? `${prefix}form-status` : undefined,
    onBlur: () => onBlur(name),
  });
  const tone = (name: FieldName) => (errors[name] ? controlError : controlOk);

  const select = (name: FieldName, placeholder: string, options: Option[], disabled = false) => (
    <select
      {...fieldProps(name)}
      title={LABELS[name]}
      className={`${control} ${selectBox} ${tone(name)}`}
      style={{ backgroundImage: CHEVRON }}
      disabled={disabled}
      value={values[name]}
      onChange={(e) => setValue(name, e.target.value)}
    >
      <option value="" disabled>
        {placeholder}
      </option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );

  return (
    <div
      className={
        isPopup
          ? "w-full bg-white"
          : "w-full rounded-[24px] bg-white p-[22px] shadow-[0_20px_45px_rgb(12_46_24/0.25)] lg:p-2.5"
      }
    >
      <h5
        id={titleId}
        className="mb-1 text-center font-heading text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-navy lg:text-[24px]"
      >
        Enquire Now
      </h5>
      <p className="mb-3 text-center text-[15px] leading-[1.6] text-muted lg:mb-2 lg:text-[13px] lg:leading-[1.4]">
        Take the first step towards a brighter tomorrow.
      </p>
      <form ref={formRef} onSubmit={handleSubmit} noValidate name={isPopup ? "contactform-popup" : "contactform"}>
        <div className={`grid gap-2 ${isPopup ? "" : "px-1 pt-2"}`}>
          <input
            {...fieldProps("studentName")}
            type="text"
            placeholder="Student Name*"
            autoComplete="off"
            maxLength={60}
            className={`${control} ${tone("studentName")}`}
            value={values.studentName}
            onChange={(e) => setValue("studentName", e.target.value)}
          />
          <div className="group flex w-full items-stretch">
            <span
              className={`flex items-center whitespace-nowrap rounded-l-lg border border-r-0 bg-cream px-2.5 text-[15px] font-semibold text-navy ${
                errors.phone ? "border-red-600" : "border-field group-focus-within:border-green"
              }`}
            >
              +91
            </span>
            <input
              {...fieldProps("phone")}
              type="tel"
              placeholder="Phone Number*"
              autoComplete="tel-national"
              inputMode="numeric"
              maxLength={10}
              className={`${control} ${tone("phone")} !rounded-l-none`}
              value={values.phone}
              onChange={(e) => setValue("phone", e.target.value.replace(/\D/g, "").slice(0, 10))}
            />
          </div>
          {select("curriculumId", "Select Curriculum*", CURRICULA)}
          {select("classId", "Select Grade*", classes, classes.length === 0)}
          {/* Honeypot: hidden from people, filled by bots. */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          {/* Invisible Cloudflare Turnstile: runs on submit; shows a box only if Cloudflare needs a click. */}
          <div ref={turnstileRef} className="empty:hidden" />
          <div className="mt-2">
            <button
              type="submit"
              disabled={submitting}
              className={`w-full rounded-full bg-sun p-3 text-[16px] font-semibold text-navy transition-colors duration-200 hover:bg-sun-dark ${
                submitting ? "pointer-events-none opacity-70" : ""
              }`}
            >
              {submitting ? "Submitting..." : "Submit Now"}
            </button>
          </div>
          <div
            id={`${prefix}form-status`}
            className="text-center text-[13px] font-semibold leading-[1.35]"
            role="status"
          >
            {message && <span className="text-red-700">{message}</span>}
          </div>
        </div>
      </form>
    </div>
  );
}
