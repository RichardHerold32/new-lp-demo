import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ThankYouArt } from "@/components/ThankYouArt";
import { ThankYouTracker } from "@/components/ThankYouTracker";
import { SITE_TITLE } from "@/lib/siteMeta";

// The thank-you page of the DPS Nacharam landing pages (dpsnacharam-lps: LpThankYou.tsx and ThankYouBody.tsx):
// the school's logo over "Thank You!", the envelope illustration, what happens next and a button back to the page.
// The enquiry form opens it once the enquiry has been accepted. Animations are in globals.css (.lp-thank-you).
export const metadata: Metadata = {
  // Same pattern as the landing pages' thank-you pages (dpsnacharam-lps/src/lib/programMetadata.ts).
  title: `Thank you | ${SITE_TITLE}`,
  robots: { index: false, follow: false },
};

const STEPS = [
  { icon: "fa-clipboard-check", title: "We review your enquiry", text: "Our admissions team has your details." },
  { icon: "fa-phone-volume", title: "We call you back", text: "Within one working day." },
  { icon: "fa-school", title: "You visit the campus", text: "Meet our teachers and see the school." },
];

/** Delay for the staggered fade-up (see .lp-thank-you__rise in globals.css). */
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function ThankYou() {
  return (
    <main className="lp-thank-you flex min-h-svh flex-col items-center px-4 pb-14 pt-8 text-center lg:pb-20 lg:pt-10">
      <Link href="/" className="inline-flex shrink-0 items-center" aria-label="Delhi Public School - Mahendra Hills, Nacharam, Nadergul">
        <Image
          src="/assets/logo/dps-logo.png"
          alt="Delhi Public School - Mahendra Hills | Nacharam | Nadergul"
          width={498}
          height={84}
          sizes="250px"
          loading="eager"
          className="h-8 w-auto lg:h-[42px]"
        />
      </Link>

      {/* Tag Manager conversion event, once per accepted enquiry. */}
      <ThankYouTracker />

      <section className="flex w-full flex-1 flex-col items-center justify-center pt-8 lg:pt-10">
        <p
          className="lp-thank-you__rise inline-flex items-center gap-1.5 rounded-full bg-mint-100 px-3.5 py-1.5 text-[13px] font-semibold text-green"
          style={delay(0)}
        >
          <i className="fa-regular fa-circle-check text-[15px]" aria-hidden="true" />
          Enquiry received
        </p>
        <h1
          className="lp-thank-you__rise mt-5 font-heading text-[46px] font-bold leading-none tracking-[-0.03em] text-black lg:text-[64px]"
          style={delay(80)}
        >
          Thank You!
        </h1>
        <p className="lp-thank-you__rise mt-2.5 text-[16px] text-neutral-700 lg:text-[19px]" style={delay(160)}>
          for choosing us
        </p>

        <ThankYouArt className="mt-5 h-auto w-[290px] lg:mt-6 lg:w-[380px]" />

        <p
          className="lp-thank-you__rise mt-5 text-[16px] leading-[1.7] text-neutral-800 lg:mt-6 lg:text-[18px]"
          style={delay(500)}
        >
          Your submission has been received.
          <br />
          We will be in touch and contact you soon!
        </p>

        <ol
          className="lp-thank-you__rise mt-8 grid w-full max-w-[360px] gap-3 text-left sm:max-w-[860px] sm:grid-cols-3 lg:mt-10"
          style={delay(620)}
          aria-label="What happens next"
        >
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="flex items-start gap-3 rounded-2xl border border-line bg-white/80 p-4 backdrop-blur-sm"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-mint-100 text-[17px] text-green">
                <i className={`fa-solid ${step.icon}`} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[15px] font-semibold text-black">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </span>
                <span className="mt-0.5 block text-[13.5px] leading-snug text-neutral-600">{step.text}</span>
              </span>
            </li>
          ))}
        </ol>

        <Link
          href="/"
          className="lp-thank-you__rise group mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-black px-8 text-[16px] font-medium text-white shadow-[0_10px_24px_-10px_rgba(0,0,0,0.55)] transition hover:-translate-y-0.5 hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 lg:mt-10 lg:h-[52px]"
          style={delay(740)}
        >
          Go to Site
          <i className="fa-solid fa-arrow-right text-[15px] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
