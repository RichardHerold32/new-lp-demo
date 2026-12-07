"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { EnquiryTrigger } from "@/components/EnquiryModal";
import { containerXl } from "@/lib/ui";

const MENU = [
  { href: "#glance", label: "At a Glance" },
  { href: "#experience", label: "DPS Experience" },
  { href: "#about", label: "About" },
  { href: "#schools", label: "Schools" },
  { href: "#curricula", label: "Curriculum" },
  { href: "#difference", label: "DPS Difference" },
  { href: "#parents", label: "Parents" },
];

type HeaderProps = {
  /** Minimal variant with a phone link and no menu. */
  minimal?: boolean;
};

const actionClass = "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-sun px-4 py-2 text-[16px] font-semibold leading-none text-navy transition-colors duration-200 hover:bg-sun-dark max-sm:gap-1 max-sm:px-2 max-sm:py-1.5 max-sm:text-[12px] max-[380.02px]:px-[7px] max-[380.02px]:py-[5px] max-[380.02px]:text-[11px]";

function PhoneIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5 stroke-navy max-sm:size-4"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export default function Header({ minimal = false }: HeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[9999] bg-white shadow-[0_1px_0_#e9edeb]">
      <nav className="py-1.5">
        <div
          className={`${containerXl} grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 xl:flex xl:flex-nowrap xl:justify-between xl:gap-3`}
        >
          <Link href="/" className="col-start-1 row-start-1 min-w-0 py-[5px] max-sm:py-1">
            <Image
              src="/assets/logo/logo.png"
              alt="Delhi Public School Nacharam and Cambridge International School"
              width={5503}
              height={976}
              sizes="(min-width: 1280px) 240px, 220px"
              loading="eager"
              className="h-auto w-[220px] max-w-full xl:w-[240px]"
            />
          </Link>

          {!minimal && (
            <>
              <button
                type="button"
                aria-controls="siteMenu"
                aria-expanded={open}
                aria-label="Toggle menu"
                onClick={() => setOpen((value) => !value)}
                className="col-start-2 row-start-1 grid size-12 cursor-pointer place-items-center rounded-lg bg-green text-[24px] leading-none text-white transition-colors hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green xl:hidden"
              >
                <i className="fa-solid fa-bars" aria-hidden="true" />
              </button>

              <div
                id="siteMenu"
                className={`col-span-full row-start-2 grid w-full transition-[grid-template-rows] duration-[350ms] ease-[ease] xl:flex xl:w-auto xl:flex-auto ${
                  open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div
                  className={`min-h-0 overflow-hidden xl:visible xl:flex xl:flex-1 xl:overflow-visible ${
                    open ? "" : "invisible"
                  }`}
                >
                  <ul className="flex flex-1 flex-col items-start gap-x-1 gap-y-0.5 pb-3 pt-2 xl:flex-row xl:items-center xl:justify-center xl:p-0">
                    {MENU.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          className="block whitespace-nowrap py-2.5 text-[15px] font-semibold leading-[1.2] text-navy hover:text-green focus:text-green xl:p-2 xl:text-[13px]"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}

          <div className={minimal ? "col-start-2 row-start-1 flex flex-none justify-end" : "hidden xl:ml-2 xl:flex xl:flex-none"}>
            {minimal ? (
              <a href="tel:+917670900348" className={actionClass}>
                <PhoneIcon />
                +91 76709 00348
              </a>
            ) : (
              <EnquiryTrigger className={actionClass}>Enquire Now</EnquiryTrigger>
            )}
          </div>
        </div>
      </nav>
      {!minimal && (
        <a
          href="#banner-form-row"
          onClick={() => setOpen(false)}
          className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] inline-flex min-h-12 items-center justify-center rounded-full bg-sun px-5 text-[16px] font-semibold text-navy shadow-[0_4px_16px_rgb(12_46_24/0.3)] transition-colors hover:bg-sun-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green xl:hidden"
        >
          Register
        </a>
      )}
    </header>
  );
}
