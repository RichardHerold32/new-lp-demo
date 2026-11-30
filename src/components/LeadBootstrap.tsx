"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { captureLeadAttribution } from "@/lib/leadAttribution";

/**
 * Runs once per page view from the root layout: remembers the campaign
 * parameters of the current address (utm_source, utm_medium, utm_campaign,
 * gclid, fbclid), which the enquiry form reads back when a lead is sent.
 * Unlike the landing pages' version it does not ask for the visitor's
 * location. Renders nothing.
 */
export function LeadBootstrap() {
  const pathname = usePathname();

  useEffect(() => {
    captureLeadAttribution();
  }, [pathname]);

  return null;
}
