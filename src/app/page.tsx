import type { Metadata } from "next";
import { EnquiryProvider } from "@/components/EnquiryModal";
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
      <Footer />
    </EnquiryProvider>
  );
}
