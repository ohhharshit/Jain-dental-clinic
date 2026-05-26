"use client";
import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { useLanguage } from "@/context/LanguageContext";

// Hardcoded reviews for dark mode (Elfsight iframe can't be styled cross-origin)
const DARK_REVIEWS = [
  {
    name: "Kirti Rastogi",
    date: "25 days ago",
    rating: 5,
    text: "I have done my re-rct from here this is the best and trustworthy clinic in meerut. Dr yash is very cooperative and skilled doctor.",
    initial: "K",
    color: "#0D9488",
  },
  {
    name: "Mridul Bhardwaj",
    date: "1 month ago",
    rating: 5,
    text: "Nice, and advanced",
    initial: "M",
    color: "#1E2D56",
  },
  {
    name: "Himani Bisht",
    date: "3 months ago",
    rating: 5,
    text: "I had a very good experience and the doctor has very good behaviour towards his patient.",
    initial: "H",
    color: "#0f766e",
  },
  {
    name: "Anushka Jain",
    date: "3 months ago",
    rating: 5,
    text: "Excellent service with best patient care. Comforting ambience with a very cooperative staff. Dr Yash is a very good Doctor and provides patient satisfaction along with the best treatment.",
    initial: "A",
    color: "#dc2626",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <span style={{ color: "#f59e0b", fontSize: "1rem", letterSpacing: "2px" }}>
      {"★".repeat(count)}{"☆".repeat(5 - count)}
    </span>
  );
}

function DarkReviews() {
  return (
    <div className="dark-reviews-grid">
      {DARK_REVIEWS.map((r) => (
        <div key={r.name} className="dark-review-card">
          <div className="dark-review-top">
            <StarRating count={r.rating} />
            <p className="dark-review-text">&ldquo;{r.text}&rdquo;</p>
          </div>
          <div className="dark-review-footer">
            <span className="dark-review-avatar" style={{ background: r.color }}>
              {r.initial}
            </span>
            <div>
              <p className="dark-review-name">{r.name}</p>
              <p className="dark-review-date">{r.date} · Google Review</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const { t } = useLanguage();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isDark, setIsDark] = useState(false);

  /* Mount / re-mount the Elfsight widget in the light-mode container */
  const mountWidget = () => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    wrapper.innerHTML = "";
    const div = document.createElement("div");
    div.className = "elfsight-app-a4b925eb-ff93-43a7-bcfa-ec1a39e5cbe4";
    div.setAttribute(
      "data-elfsight-app-options",
      JSON.stringify({ widgetBackground: { type: "transparent" } })
    );
    wrapper.appendChild(div);
    if (typeof window !== "undefined" && (window as any).eapps) {
      try { (window as any).eapps.AppsManager.initializeAll?.(); } catch { /* noop */ }
    }
  };

  useEffect(() => {
    const dark = document.body.classList.contains("dark-theme");
    setIsDark(dark);
    if (!dark) mountWidget();

    const observer = new MutationObserver(() => {
      const nowDark = document.body.classList.contains("dark-theme");
      setIsDark(nowDark);
      if (!nowDark) setTimeout(mountWidget, 100);
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section id="testimonials" className="testimonials-section section-standard">
      <div className="container">
        <div className="section-header" style={{ textAlign: "center" }}>
          <h2 className="section-title text-navy">{t("test_title")}</h2>
          <div className="title-underline" />
        </div>

        {/* Light mode: live Elfsight Google Reviews widget */}
        {!isDark && (
          <>
            <Script
              src="https://elfsightcdn.com/platform.js"
              strategy="lazyOnload"
              onLoad={() => {
                if (typeof window !== "undefined" && (window as any).eapps) {
                  try { (window as any).eapps.AppsManager.initializeAll?.(); } catch { /* noop */ }
                }
              }}
            />
            <div
              ref={wrapperRef}
              className="elfsight-widget-wrapper"
              style={{ minHeight: "320px", width: "100%", marginTop: "40px" }}
            />
          </>
        )}

        {/* Dark mode: custom-styled cards (full CSS control, names always visible) */}
        {isDark && (
          <div style={{ marginTop: "40px" }}>
            <DarkReviews />
            <p style={{ textAlign: "center", marginTop: "24px", color: "#64748b", fontSize: "0.85rem" }}>
              {t("test_google_label")}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
