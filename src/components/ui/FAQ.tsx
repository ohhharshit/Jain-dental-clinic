"use client";
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import AnimateInView from "./AnimateInView";
import { useLanguage } from "@/context/LanguageContext";

export default function FAQ() {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(null);

  const faqs = [
    { q: t("faq_q1"), a: t("faq_a1") },
    { q: t("faq_q2"), a: t("faq_a2") },
    { q: t("faq_q3"), a: t("faq_a3") },
    { q: t("faq_q4"), a: t("faq_a4") },
    { q: t("faq_q5"), a: t("faq_a5") },
  ];

  // FAQPage JSON-LD for Google rich snippets
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <section id="faq" className="faq-section">
      {/* FAQPage structured data for Google rich snippets */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="container relative">
        <div className="faq-layout">
          <AnimateInView direction="left">
            <div className="faq-title-box">
              <h2>{t("faq_left_title")}</h2>
              <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.75)", marginBottom: 30, lineHeight: 1.6 }}>
                {t("faq_left_desc")}
              </p>
              <a href="tel:+919027093868" style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--accent-teal-bright)", textDecoration: "none" }}>
                Call: +91-090270 93868
              </a>
            </div>
          </AnimateInView>

          <div className="faq-accordion-wrapper" role="list">
            {faqs.map((item, i) => (
              <AnimateInView key={i} delay={i * 0.08}>
                <div className="faq-item" role="listitem">
                  <button
                    className="faq-question"
                    onClick={() => setOpen(open === i ? null : i)}
                    aria-expanded={open === i}
                    aria-controls={`faq-answer-${i}`}
                  >
                    {item.q}
                    <FaChevronDown
                      style={{ color: "var(--accent-teal)", flexShrink: 0, transition: "transform .3s", transform: open === i ? "rotate(180deg)" : "none" }}
                    />
                  </button>
                  <div
                    id={`faq-answer-${i}`}
                    className={`faq-answer${open === i ? " open" : ""}`}
                    role="region"
                    aria-labelledby={`faq-q-${i}`}
                  >
                    <div className="faq-answer-inner">{item.a}</div>
                  </div>
                </div>
              </AnimateInView>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
