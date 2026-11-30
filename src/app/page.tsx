import type { Metadata } from "next";
import { EnquiryProvider, EnquiryTrigger } from "@/components/EnquiryModal";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import About from "@/components/sections/About";
import Curriculum from "@/components/sections/Curriculum";
import Cta from "@/components/sections/Cta";
import Difference from "@/components/sections/Difference";
import Experience from "@/components/sections/Experience";
import Faqs from "@/components/sections/Faqs";
import Hero from "@/components/sections/Hero";
import Life from "@/components/sections/Life";
import Schools from "@/components/sections/Schools";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/siteMeta";

// Title, description, canonical URL and Open Graph tags, the same set the DPS Nacharam landing pages emit
// (dpsnacharam-lps/src/lib/programMetadata.ts). Robots stay as the layout sets them.
export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    locale: "en_IN",
    url: "/",
  },
};

export default function Home() {
  return (
    <EnquiryProvider>
      <Header />
      <RevealOnScroll />
      <main>
        <Hero />
        <Stats />
        <Experience />
        <About />
        <Schools />
        <Curriculum />
        <Difference />
        <Testimonials />
        <Life />
        <Faqs />
        <Cta />
      </main>
      <EnquiryTrigger className="fixed right-0 top-1/2 z-[1040] -translate-y-1/2 rotate-180 whitespace-nowrap rounded-r-[10px] bg-sun pb-[18px] pl-[11px] pr-[11px] pt-[18px] text-[14px] font-semibold tracking-[.6px] text-navy shadow-[0_8px_22px_rgb(12_46_24/0.22)] transition-colors duration-200 [writing-mode:vertical-rl] hover:bg-sun-dark max-sm:pb-3.5 max-sm:pl-[9px] max-sm:pr-[9px] max-sm:pt-3.5 max-sm:text-[12px]">
        Enquire Now
      </EnquiryTrigger>
      <Footer />
    </EnquiryProvider>
  );
}
