"use client";

import { useEffect } from "react";
import { handleFormSubmitted } from "@/lib/gtm";
import { takeThankYou } from "@/lib/thankYou";

/**
 * Fires the Tag Manager conversion event on the thank-you page, once per
 * accepted enquiry: the form leaves a note before opening the page
 * (src/lib/thankYou.ts), so reloads and direct visits push nothing.
 * Renders nothing.
 */
export function ThankYouTracker() {
  useEffect(() => {
    const pending = takeThankYou();
    if (pending) handleFormSubmitted(pending.curriculumId);
  }, []);

  return null;
}
