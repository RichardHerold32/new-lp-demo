"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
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
  /** Thank-you page variant: no menu, phone number shown instead of "Call Us". */
  minimal?: boolean;
};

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
          className={`${containerXl} grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-2 max-sm:gap-x-1.5 xl:flex xl:flex-nowrap xl:justify-between xl:gap-3`}
        >
          <Link href="/" className="col-start-1 row-start-1 min-w-0 py-[5px]">
            <Image
              src="/assets/logo/dps-logo.png"
              alt="DPS"
              width={498}
              height={84}
              sizes="(min-width: 1280px) 240px, 160px"
              loading="eager"
              className="h-auto w-[160px] xl:w-[240px]"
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
                className="col-start-2 row-start-1 flex-none rounded-md px-2 py-1.5 text-[22px] leading-none text-navy max-sm:px-1.5 max-sm:py-1 max-sm:text-[20px] xl:hidden"
              >
                <i className="fa-solid fa-bars" />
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

          <div className="col-start-3 row-start-1 flex flex-none items-center justify-end xl:ml-2">
            <a
              href="tel:+917670900348"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-sun px-4 py-2 text-[16px] font-semibold leading-none text-navy transition-colors duration-200 hover:bg-sun-dark max-sm:gap-1 max-sm:px-2 max-sm:py-1.5 max-sm:text-[12px] max-[380.02px]:px-[7px] max-[380.02px]:py-[5px] max-[380.02px]:text-[11px]"
            >
              <PhoneIcon />
              {minimal ? "+91 76709 00348" : "Call Us"}
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
