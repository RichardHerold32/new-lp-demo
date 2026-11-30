/**
 * Google Tag Manager events. The container is loaded in src/app/layout.tsx
 * when NEXT_PUBLIC_GTM_ID is set; events pushed here wait in window.dataLayer
 * until it arrives.
 *
 * As on the DPS Nacharam landing pages (dpsnacharam-lps/src/lib/gtm.ts), the
 * conversion event is named after the curriculum, so each curriculum keeps its
 * own trigger in the container:
 *
 *   cbse-dpsFormSubmitted   CBSE enquiry accepted
 *   cie-dpsFormSubmitted    Cambridge International enquiry accepted
 *   ey-dpsFormSubmitted     Early Years enquiry accepted
 *
 * Those pages cover one curriculum each; this page covers all three, so the
 * name follows the curriculum the visitor chose. These names are the triggers
 * configured inside the container and must not be renamed.
 */

type EventData = Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: EventData[];
  }
}

/** CRM curriculum id (src/content/admissionData.ts) → the landing page whose events it shares. */
const CURRICULUM_PREFIX: Record<number, string> = { 1: "cbse", 5: "cie", 18: "ey" };

/** Pushes one event to the dataLayer and logs it to the browser console, so it can be checked in DevTools. */
export const sendGTMEvent = (eventName: string, eventData: EventData = {}) => {
  if (typeof window === "undefined") return;
  const eventObject: EventData = { event: eventName, ...eventData };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(eventObject);
  console.info("Custom event triggered:", eventName, eventObject);
};

/** Lead accepted by the CRM: `<curriculum>-dpsFormSubmitted`, with the same fields as the landing pages send. */
export const handleFormSubmitted = (curriculumId: number) => {
  const curriculum = CURRICULUM_PREFIX[curriculumId] ?? "cbse";
  sendGTMEvent(`${curriculum}-dpsFormSubmitted`, {
    timestamp: new Date().toISOString(),
    "gtm.uniqueEventId": Date.now(),
    curriculum,
    program: curriculum,
    elementText: "Registration Form",
    contact_type: "Registration Form",
  });
};
