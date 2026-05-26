"use client";
import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";
import AnimateInView from "./AnimateInView";
import { useLanguage } from "@/context/LanguageContext";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="about-section section-standard">
      <div className="container">
        <div className="about-new-layout">
          {/* Left Visuals */}
          <div className="about-visuals">
            <div className="visuals-col-1">
              <div className="reach-us-card">
                <h3>{t("about_reach_us")}</h3>
                <p>{t("about_reach_desc")}</p>
                <a href="#contact" className="btn-online">{t("nav_book")}</a>
                <a href="tel:+919027093868" className="btn-call">{t("about_emergency")}</a>
              </div>
              <Image
                src="/images/dr-yash.webp"
                alt="Dr. Yash Singh"
                width={400}
                height={500}
                className="doc-image"
                onError={(e) => { (e.target as HTMLImageElement).src = "https://placehold.co/400x500?text=Dr.+Yash+Singh"; }}
              />
            </div>
            <div className="visuals-col-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/interior-opt.webp"
                alt="Clinic Interior"
                width={800}
                height={1000}
                loading="lazy"
                decoding="async"
                className="clinic-interior-img"
                onError={(e) => { (e.target as HTMLImageElement).src = "https://placehold.co/800x1000?text=Clinic+Interior"; }}
              />
            </div>
          </div>

          {/* Right Text */}
          <div className="about-text-content">
            <AnimateInView direction="right" delay={0.1}>
              <span className="section-subtitle-tag">{t("about_subtitle")}</span>
              <h2 className="legacy-title">{t("about_title")}</h2>
            </AnimateInView>
            <AnimateInView direction="right" delay={0.2}>
              <p className="bold-intro">
                {t("about_p1")}
              </p>
            </AnimateInView>
            <AnimateInView direction="right" delay={0.3}>
              <p className="body-text">
                {t("about_p2")}
              </p>
            </AnimateInView>
            <AnimateInView direction="right" delay={0.4}>
              <ul className="about-list">
                <li><FaCheckCircle color="var(--accent-teal)" size={20} /> {t("about_feature_1")}</li>
                <li><FaCheckCircle color="var(--accent-teal)" size={20} /> {t("about_feature_2")}</li>
                <li><FaCheckCircle color="var(--accent-teal)" size={20} /> {t("about_feature_3")}</li>
              </ul>
            </AnimateInView>
          </div>
        </div>
      </div>
    </section>
  );
}
