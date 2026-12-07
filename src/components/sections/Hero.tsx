import Image from "next/image";
import EnquiryForm from "@/components/EnquiryForm";

// White hero with a full-width green strip under the photo. The section itself is the grid on desktop, so
// the strip can span the full width.
//   1200px and up: three columns, centred as a group. The student cutout on the left, the headline in the
//                  middle, the enquiry form on the right.
//   992–1199px:    two columns. Centred headline over the cutout on the left, the form on the right.
//   below 992px:   stacked. Headline, photo, strip, form.
export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white lg:grid lg:grid-cols-[minmax(12px,1fr)_minmax(0,740px)_minmax(0,400px)_minmax(12px,1fr)] xl:grid-cols-[minmax(12px,1fr)_auto_minmax(0,390px)_auto_minmax(0,1fr)]"
    >
      {/* From 1200px this wrapper dissolves (`contents`), so the headline and the photo are separate columns. */}
      <div className="flex flex-col max-sm:h-[calc(100svh-117px)] max-sm:min-h-[340px] lg:col-start-2 lg:row-start-1 lg:pl-3 xl:contents">
        {/* The hero text fades up on page load (`fade-up`, no script needed); other sections fade up on scroll. */}
        <div className="shrink-0 px-5 pt-7 text-center sm:pt-9 lg:px-0 lg:pt-8 xl:col-start-3 xl:row-start-1 xl:self-center xl:py-6 xl:pl-7 xl:pr-2 xl:text-left">
          <p className="fade-up inline-flex items-center gap-2 rounded-full bg-mint-100 px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.1em] text-green lg:text-[14px] xl:text-[13px]">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-green opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-green" />
            </span>
            Admissions Open 2027–28
          </p>
          {/* 992–1199px: one line, so the photo below gets the height. From 1200px: three lines beside the photo. */}
          <h1 className="fade-up reveal-1 mt-3 font-heading text-[34px] font-extrabold leading-[1.05] tracking-[-0.03em] text-navy sm:text-[44px] lg:whitespace-nowrap lg:text-[38px] xl:mt-5 xl:whitespace-normal xl:text-[46px] 2xl:text-[52px]">
            Delhi Public <br className="max-xl:hidden" />
            School, <span className="text-green xl:block">Nacharam</span>
          </h1>
          <p className="fade-up reveal-2 mx-auto mt-3 max-w-[460px] text-balance text-[16px] leading-[1.5] text-muted lg:mt-2.5 lg:max-w-none xl:mx-0 xl:mt-4 xl:max-w-[320px] xl:text-[17px]">
            Early Years, CBSE and Cambridge International, from Nursery to Grade XII.
          </p>
        </div>

        {/* The cutout stands on the strip. The file is 1080x1350 with an empty top quarter, so the frame is
            1080x1050 and the photo is anchored to its bottom edge, which crops only empty space.
            On desktop the frame's width follows the window height, so the strip stays on screen on short
            laptops; from 1200px it also leaves 390px each for the headline and the form. */}
        <div className="relative mx-auto mt-auto aspect-[1080/1050] w-full max-w-[520px] overflow-hidden max-sm:min-h-0 max-sm:flex-1 max-sm:aspect-auto lg:mt-1 lg:w-[min(100%,max(380px,(100svh_-_318px)_*_1.028))] lg:max-w-[760px] xl:col-start-2 xl:row-start-1 xl:mt-4 xl:w-[clamp(380px,min(100vw_-_804px,(100svh_-_155px)_*_1.028),820px)] xl:max-w-none xl:self-end">
          <span
            aria-hidden="true"
            className="absolute bottom-[-18%] left-1/2 aspect-square w-[92%] -translate-x-1/2 rounded-full bg-mint-100 shadow-[0_0_0_14px_var(--color-cream)]"
          />
          <Image
            src="/assets/images/hero/hero1.png"
            alt="Three DPS Nacharam students in uniform giving a thumbs up"
            fill
            sizes="(max-width: 520px) 100vw, (max-width: 991px) 520px, 820px"
            loading="eager"
            fetchPriority="high"
            className="object-cover object-bottom"
          />
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 bg-[linear-gradient(90deg,var(--color-navy2),var(--color-green)_30%,var(--color-green)_70%,var(--color-navy2))] px-4 py-3 font-heading text-[22px] font-bold tracking-[0.2em] text-white sm:gap-6 sm:text-[26px] lg:col-span-full lg:row-start-2 lg:py-3.5 lg:text-[30px]">
        <span>CBSE</span>
        <span className="font-normal text-white/60">|</span>
        <span>CIE</span>
      </div>

      <div
        id="banner-form-row"
        tabIndex={-1}
        className="scroll-mt-[72px] bg-cream px-4 py-7 sm:py-9 lg:col-start-3 lg:row-start-1 lg:self-center lg:bg-transparent lg:py-8 lg:pl-8 lg:pr-9 xl:col-start-4 xl:w-[390px] xl:py-5 xl:pl-3 xl:pr-[52px]"
      >
        {/* Desktop: a green panel sits offset behind the white form card. */}
        <div className="relative mx-auto max-w-[460px] lg:before:absolute lg:before:inset-0 lg:before:translate-x-2.5 lg:before:translate-y-2.5 lg:before:rounded-[24px] lg:before:bg-green">
          <div className="relative">
            <EnquiryForm variant="banner" />
          </div>
        </div>
      </div>
    </section>
  );
}
