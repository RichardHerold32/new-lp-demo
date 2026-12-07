import Image from "next/image";

const FOOTER = {
  address: [
    "Plot No 44, 42 A, Behind Nacharam Telephone Exchange,",
    "Nacharam, Uppal Mandal, Hyderabad, Telangana - 500076",
  ],
};

// The footer logo has white lettering for the dark green background.
export default function Footer() {
  return (
    <footer className="bg-deep py-7 text-white/80">
      <div className="mx-auto flex w-full max-w-[1208px] flex-col items-start gap-6 px-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="inline-flex max-w-full flex-none items-center py-2">
          <Image
            src="/assets/logo/footer_logo.webp"
            alt="Delhi Public School Nacharam and Cambridge International School"
            width={4531}
            height={491}
            sizes="280px"
            className="h-auto w-[280px] max-w-full"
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
