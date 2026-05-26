"use client";
import { useEffect, useRef, useState } from "react";
import AnimateInView from "./AnimateInView";
import { useLanguage } from "@/context/LanguageContext";

interface BeforeAfterProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt?: string;
  afterAlt?: string;
  titleKey?: string;
  subtitleKey?: string;
}

function BeforeAfterSlider({ beforeSrc, afterSrc, beforeAlt = "Before treatment", afterAlt = "After treatment" }: BeforeAfterProps) {
  const { t } = useLanguage();
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setPosition(pct);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    setDragging(true);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    updatePosition(e.clientX);
  };
  const onPointerUp = () => setDragging(false);

  // Keyboard control
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPosition(p => Math.max(0, p - 2));
    if (e.key === "ArrowRight") setPosition(p => Math.min(100, p + 2));
  };

  return (
    <div
      ref={containerRef}
      className="ba-slider"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      aria-label="Before and after comparison slider"
    >
      {/* After image (full width, behind) */}
      <img src={afterSrc} alt={afterAlt} className="ba-img ba-after" draggable={false} />

      {/* Before image (clipped to slider position) */}
      <div className="ba-before-wrap" style={{ width: `${position}%` }}>
        <img src={beforeSrc} alt={beforeAlt} className="ba-img ba-before" draggable={false} />
      </div>

      {/* Labels */}
      <span className="ba-label ba-label-before" aria-hidden="true">{t("results_before")}</span>
      <span className="ba-label ba-label-after" aria-hidden="true">{t("results_after")}</span>

      {/* Drag handle */}
      <div
        className={`ba-handle${dragging ? " dragging" : ""}`}
        style={{ left: `${position}%` }}
        role="slider"
        aria-valuenow={Math.round(position)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Drag to compare before and after"
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        <div className="ba-handle-line" />
        <div className="ba-handle-circle">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M7 5l-4 5 4 5M13 5l4 5-4 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className="ba-handle-line" />
      </div>
    </div>
  );
}

const CASES = [
  {
    titleKey: "results_case1_title",
    subtitleKey: "results_case1_subtitle",
    beforeSrc: "/images/gallery/whitening-before.webp",
    afterSrc: "/images/gallery/whitening-after.webp",
    beforeAlt: "Patient teeth before professional whitening treatment (discolored/yellow)",
    afterAlt: "Patient teeth after professional whitening treatment (bright and clean)",
  },
  {
    titleKey: "results_case2_title",
    subtitleKey: "results_case2_subtitle",
    beforeSrc: "/images/gallery/filling-before.webp",
    afterSrc: "/images/gallery/filling-after.webp",
    beforeAlt: "Patient tooth with a visible dark cavity",
    afterAlt: "Patient tooth completely restored with natural-looking white composite filling",
  },
];

export default function BeforeAfterSection() {
  const { t } = useLanguage();

  return (
    <section id="results" className="ba-section section-standard">
      <div className="container">
        <AnimateInView>
          <div className="section-header">
            <span className="section-subtitle-tag">{t("results_subtitle")}</span>
            <h2 className="section-title">{t("results_title")}</h2>
            <div className="title-underline" />
            <p className="ba-section-desc">
              {t("results_desc")}
            </p>
          </div>
        </AnimateInView>

        <div className="ba-grid">
          {CASES.map((c, i) => (
            <AnimateInView key={c.titleKey} delay={i * 0.12}>
              <div className="ba-card">
                <BeforeAfterSlider {...c} />
                <div className="ba-card-info">
                  <h3 className="ba-card-title">{t(c.titleKey)}</h3>
                  <span className="ba-card-sub">{t(c.subtitleKey)}</span>
                </div>
              </div>
            </AnimateInView>
          ))}
        </div>

        <AnimateInView delay={0.3}>
          <p className="ba-disclaimer">
            {t("results_disclaimer")}
          </p>
        </AnimateInView>
      </div>
    </section>
  );
}
