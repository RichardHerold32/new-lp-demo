"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  HOSTEL_FIXED_GENDER,
  admissionTypes,
  curriculumArray,
  genderOptions,
  getAdmissionTypesByCurriculum,
  getClassesBySelection,
  isGender,
  isHostel,
} from "@/content/admissionData";
import { TurnstileError, useTurnstile } from "@/components/useTurnstile";
import { handleFormSubmitted } from "@/lib/gtm";
import { EMAIL_RE, LEAD_NETWORK_ERROR, MOBILE_RE, isAllowedEmailDomain, normalizeMobile } from "@/lib/lead";
import { findDuplicateLead, rememberSubmittedLead } from "@/lib/leadDuplicates";
import { submitLead } from "@/lib/submitLead";
import { THANK_YOU_PATH, rememberThankYou } from "@/lib/thankYou";

/*
 * The DPS Nacharam enquiry form: one form for CBSE, Cambridge International and Early Years.
 *
 * The logic follows the landing pages' shared form (dpsnacharam-lps/src/components/lp/EnquiryForm.tsx):
 * the same class table, validation rules, duplicate guard, Turnstile check and CRM hand-off. The visitor
 * picks an admission type first; the Curriculum list then offers the curricula with classes for it, and the
 * Grade list the classes for that pair (hostel grades also need "Hostel For"). Only the grade's CRM class id
 * is sent; curriculum and admission type just narrow the list.
 */

type EnquiryFormProps = {
  /** "banner": the hero card. "popup": inside the enquiry modal. */
  variant: "banner" | "popup";
  titleId?: string;
};

type FieldName = "parentName" | "studentName" | "email" | "phone" | "admissionTypeId" | "curriculumId" | "gender" | "classId";

type Values = Record<FieldName, string>;

type Option = { value: string; label: string };

/** Validation and focus order; also the order the fields are shown in. */
const ORDER: FieldName[] = ["parentName", "studentName", "email", "phone", "admissionTypeId", "curriculumId", "gender", "classId"];

const LABELS: Record<FieldName, string> = {
  parentName: "Parent Name",
  studentName: "Student Name",
  email: "Email",
  phone: "Phone Number",
  admissionTypeId: "Admission Type",
  curriculumId: "Curriculum",
  gender: "Hostel For",
  classId: "Grade",
};

const EMPTY: Values = { parentName: "", studentName: "", email: "", phone: "", admissionTypeId: "", curriculumId: "", gender: "", classId: "" };

/** The Early Years page's wording for the CRM's Early Years class names (dpsnacharam-lps/src/content/programs.ts). */
const CLASS_LABELS: Record<string, string> = {
  "EY-1 (Nur)": "Nursery (age 3)",
  "EY-2 (PP1/LKG)": "LKG (age 4)",
  "EY-3 (PP2/UKG)": "UKG (age 5)",
};

const NAME_RE = /^[A-Za-z][A-Za-z .'-]*$/;

const ADMISSION_TYPE_OPTIONS: Option[] = admissionTypes.map((t) => ({ value: String(t.admissionTypeId), label: t.admissionTypeName }));

/** Curricula with classes for the admission type: all three for Day Scholar, CBSE and Cambridge for Hostel. */
function curriculaFor(admissionTypeId: string): Option[] {
  if (!admissionTypeId) return [];
  return curriculumArray
    .filter((c) => getAdmissionTypesByCurriculum(c.curriculumId).some((t) => String(t.admissionTypeId) === admissionTypeId))
    .map((c) => ({ value: String(c.curriculumId), label: c.curriculumName }));
}

/** Hostel genders (the campus's one gender when its hostel takes one only); none for day scholars. */
function gendersFor(admissionTypeId: string): Option[] {
  if (!isHostel(admissionTypeId)) return [];
  return genderOptions.filter((g) => !HOSTEL_FIXED_GENDER || g.value === HOSTEL_FIXED_GENDER);
}

/** Grades for the selection, each valued with its CRM class id; hostel grades need the gender first. */
function classesFor(values: Values): Option[] {
  if (!values.curriculumId || !values.admissionTypeId) return [];
  return getClassesBySelection(values.curriculumId, values.admissionTypeId, isGender(values.gender) ? values.gender : "").map((c) => ({
    value: String(c.classId),
    label: CLASS_LABELS[c.className] ?? c.className,
  }));
}

/** Returns an error message for one field, or "" when it is valid. Same rules and wording as the landing pages. */
function validateField(name: FieldName, values: Values): string {
  const v = values[name].trim();
  switch (name) {
    case "studentName":
    case "parentName": {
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
    case "email": {
      if (!v) return `${LABELS.email} is required.`;
      if (v.length > 120) return "Email must be 120 characters or fewer.";
      if (!EMAIL_RE.test(v)) return "Invalid email format.";
      if (!isAllowedEmailDomain(v)) return "Given email domain is not allowed.";
      return "";
    }
    case "gender":
      // Asked only for hostel enquiries.
      if (!isHostel(values.admissionTypeId)) return "";
      return v ? "" : `${LABELS.gender} is required.`;
    case "admissionTypeId":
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

// Half-width fields use the tighter sizing of the source form.
const half = "!pl-2 !text-[12px]";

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

  const hostel = isHostel(values.admissionTypeId);
  const curricula = curriculaFor(values.admissionTypeId);
  const genders = gendersFor(values.admissionTypeId);
  const classes = classesFor(values);
  // Fields that take part in validation; Hostel For counts only for hostel enquiries.
  const active = ORDER.filter((name) => name !== "gender" || hostel);

  function setValue(name: FieldName, value: string) {
    const next = { ...values, [name]: value };
    const cleared: FieldName[] = [];
    if (name === "admissionTypeId") {
      // Day-scholar and hostel grades have different class ids, so the grade is always chosen again.
      if (!curriculaFor(value).some((c) => c.value === next.curriculumId)) {
        next.curriculumId = "";
        cleared.push("curriculumId");
      }
      const offered = gendersFor(value);
      next.gender = offered.length === 1 ? offered[0].value : "";
      next.classId = "";
      cleared.push("gender", "classId");
    }
    if (name === "curriculumId" || name === "gender") {
      next.classId = "";
      cleared.push("classId");
    }
    setValues(next);
    setSubmitError("");
    setErrors((prev) => {
      const updated = { ...prev };
      // A field already marked invalid is re-checked as the visitor corrects it.
      if (prev[name]) updated[name] = validateField(name, next) || undefined;
      for (const field of cleared) updated[field] = undefined;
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
    for (const name of active) {
      const message = validateField(name, values);
      if (message) found[name] = message;
    }
    setErrors(found);
    const firstInvalid = active.find((name) => found[name]);
    if (firstInvalid) {
      focusField(firstInvalid);
      return;
    }

    // Duplicate guard: one enquiry per phone number / email from this browser (checked before sending).
    const mobileNumber = normalizeMobile(values.phone);
    const email = values.email.trim();
    const duplicate = findDuplicateLead(mobileNumber, email);
    if (duplicate.phone || duplicate.email) {
      setErrors({ phone: duplicate.phone, email: duplicate.email });
      focusField(duplicate.phone ? "phone" : "email");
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
          parentName: values.parentName.trim(),
          email,
          mobileNumber,
          classId: Number(values.classId),
          // "MALE" / "FEMALE" for hostel enquiries; left out for day scholars.
          ...(hostel && isGender(values.gender) ? { gender: values.gender } : {}),
        },
        { turnstileToken, website: honeypot, source: isPopup ? "cta" : "hero", page: window.location.href },
      );
      if (!result.ok) {
        // The form stays filled in so the visitor can try again.
        setSubmitting(false);
        setSubmitError(result.message);
        return;
      }
      // Block repeat enquiries from this browser only once the lead is accepted.
      rememberSubmittedLead(mobileNumber, email);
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
  const firstError = active.map((name) => errors[name]).find(Boolean);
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

  const select = (name: FieldName, placeholder: string, options: Option[], extra: { disabled?: boolean; className?: string } = {}) => (
    <select
      {...fieldProps(name)}
      title={LABELS[name]}
      className={`${control} ${selectBox} ${tone(name)} ${extra.className ?? ""}`}
      style={{ backgroundImage: CHEVRON }}
      disabled={extra.disabled}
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

  // The popup pairs the short text fields; the narrower hero card gives each its own row.
  const pair = isPopup ? "col-span-1" : "col-span-2";
  const pairText = isPopup ? `${half} !pr-2` : "";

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
        <div className={`grid grid-cols-2 gap-2 ${isPopup ? "" : "px-1 pt-2"}`}>
          <div className={pair}>
            <input
              {...fieldProps("parentName")}
              type="text"
              placeholder="Parent Name*"
              autoComplete="name"
              maxLength={60}
              className={`${control} ${tone("parentName")} ${pairText}`}
              value={values.parentName}
              onChange={(e) => setValue("parentName", e.target.value)}
            />
          </div>
          <div className={pair}>
            <input
              {...fieldProps("studentName")}
              type="text"
              placeholder="Student Name*"
              autoComplete="off"
              maxLength={60}
              className={`${control} ${tone("studentName")} ${pairText}`}
              value={values.studentName}
              onChange={(e) => setValue("studentName", e.target.value)}
            />
          </div>
          <div className={pair}>
            <input
              {...fieldProps("email")}
              type="email"
              placeholder="Email*"
              autoComplete="email"
              maxLength={120}
              className={`${control} ${tone("email")} ${pairText}`}
              value={values.email}
              onChange={(e) => setValue("email", e.target.value)}
            />
          </div>
          <div className={pair}>
            <div className="group flex w-full items-stretch">
              <span
                className={`flex items-center whitespace-nowrap rounded-l-lg border border-r-0 bg-cream font-semibold text-navy ${
                  errors.phone ? "border-red-600" : "border-field group-focus-within:border-green"
                } ${isPopup ? "px-2 text-[12px]" : "px-2.5 text-[15px]"}`}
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
                className={`${control} ${tone("phone")} !rounded-l-none ${pairText}`}
                value={values.phone}
                // Digits only; anything else typed or pasted is dropped.
                onChange={(e) => setValue("phone", e.target.value.replace(/\D/g, "").slice(0, 10))}
              />
            </div>
          </div>
          <div>{select("admissionTypeId", "Admission Type*", ADMISSION_TYPE_OPTIONS, { className: `${half} !pr-6` })}</div>
          <div>
            {select("curriculumId", "Select Curriculum*", curricula, {
              className: `${half} !pr-6`,
              // The list depends on the admission type: Early Years has no hostel.
              disabled: !values.admissionTypeId,
            })}
          </div>
          {hostel && <div>{select("gender", "Hostel For*", genders, { className: `${half} !pr-6` })}</div>}
          <div className={hostel ? "" : "col-span-2"}>
            {select("classId", "Select Grade*", classes, {
              className: hostel ? `${half} !pr-6` : "",
              // Disabled until the selection above yields grades.
              disabled: classes.length === 0,
            })}
          </div>
          {/* Honeypot: hidden from people, filled by bots. */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          {/* Invisible Cloudflare Turnstile: runs on submit; shows a box only if Cloudflare needs a click. */}
          <div ref={turnstileRef} className="col-span-2 empty:hidden" />
          <div className="col-span-2 mt-2">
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
            className="col-span-2 text-center text-[13px] font-semibold leading-[1.35]"
            role="status"
          >
            {message && <span className="text-red-700">{message}</span>}
          </div>
        </div>
      </form>
    </div>
  );
}
