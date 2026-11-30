import Image from "next/image";

const FOOTER = {
  address: [
    "Plot No 44, 42 A, Behind Nacharam Telephone Exchange,",
    "Nacharam, Uppal Mandal, Hyderabad, Telangana - 500076",
  ],
};

// Same bar as the DPS Nacharam landing pages: deep green, logo on a white chip, white text at 80%.
// Logo on the left, address on the right; stacked on phones and tablets.
export default function Footer() {
  return (
    <footer className="bg-deep py-7 text-white/80">
      <div className="mx-auto flex w-full max-w-[1208px] flex-col items-start gap-6 px-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="inline-flex h-11 flex-none items-center bg-white px-3">
          <Image
            src="/assets/logo/dps-logo.png"
            alt="Delhi Public School - Mahendra Hills | Nacharam | Nadergul"
            width={498}
            height={84}
            sizes="166px"
            className="h-7 w-auto"
          />
        </div>
        <address className="flex items-start gap-2.5 text-[15px] not-italic leading-[1.5] lg:text-[16px]">
          <i className="fa-solid fa-location-dot mt-[5px] text-sun" aria-hidden="true" />
          <span>
            {FOOTER.address.map((line) => (
              // One line each from tablets up; on phones the address wraps as a single paragraph.
              <span key={line} className="sm:block">
                {line}{" "}
              </span>
            ))}
          </span>
        </address>
      </div>
    </footer>
  );
}
