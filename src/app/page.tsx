"use client";
import dynamic from "next/dynamic";
import ErrorBoundary from "@/components/ui/ErrorBoundary";
import About from "@/components/ui/About";
import Services from "@/components/ui/Services";
import StatsCounter from "@/components/ui/StatsCounter";
import DoctorsSection from "@/components/ui/DoctorsSection";
import Gallery from "@/components/ui/Gallery";
import FAQ from "@/components/ui/FAQ";
import Contact from "@/components/ui/Contact";

import { useLanguage } from "@/context/LanguageContext";

// Hero — lazy loaded (heavy canvas + 59 frames)
const Hero = dynamic(() => import("@/components/ui/Hero"), {
  ssr: false,
  loading: () => <div style={{ height: "100vh", background: "#0A0F1C" }} />,
});

// Testimonials — lazy loaded (Elfsight iframe)
const Testimonials = dynamic(() => import("@/components/ui/Testimonials"), {
  ssr: false,
  loading: () => null,
});

// Before/After — lazy loaded (not above fold)
const BeforeAfterSection = dynamic(() => import("@/components/ui/BeforeAfterSection"), {
  ssr: false,
  loading: () => null,
});

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      {/* Skip to main content — screen reader + keyboard navigation */}
      <a href="#main-content" className="skip-nav-link">
        {t("skip_to_main")}
      </a>

      <ErrorBoundary sectionName="Hero">
        <Hero />
      </ErrorBoundary>

      <main id="main-content">
        <About />
        <StatsCounter />
        <Services />
        <DoctorsSection />

        <ErrorBoundary sectionName="Testimonials">
          <Testimonials />
        </ErrorBoundary>

        <BeforeAfterSection />
        <Gallery />
        <FAQ />
        <Contact />
      </main>
    </>
  );
}
