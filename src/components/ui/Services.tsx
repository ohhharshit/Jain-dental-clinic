"use client";
import { FaWandMagicSparkles, FaTooth, FaTeeth, FaChild, FaTeethOpen, FaKitMedical, FaCalendarCheck, FaArrowRight } from "react-icons/fa6";
import AnimateInView from "./AnimateInView";
import { useLanguage } from "@/context/LanguageContext";

const SERVICES_CONFIG = [
  { icon: FaWandMagicSparkles, titleKey: "service_cosmetic_title", descKey: "service_cosmetic_desc" },
  { icon: FaTooth,             titleKey: "service_general_title",  descKey: "service_general_desc" },
  { icon: FaTeeth,             titleKey: "service_implants_title", descKey: "service_implants_desc" },
  { icon: FaChild,             titleKey: "service_pediatric_title",descKey: "service_pediatric_desc" },
  { icon: FaTeethOpen,         titleKey: "service_ortho_title",    descKey: "service_ortho_desc" },
  { icon: FaKitMedical,        titleKey: "service_emergency_title",descKey: "service_emergency_desc" },
];

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="services-section section-standard">
      <div className="services-container">
        <AnimateInView>
          <div className="section-header">
            <h2 className="section-title">{t("services_title")}</h2>
            <p className="section-subtitle" style={{ color: "var(--text-muted)", maxWidth: 600, margin: "0 auto 16px" }}>
              {t("services_desc")}
            </p>
            <div className="title-underline" />
          </div>
        </AnimateInView>

        <div className="services-grid">
          {SERVICES_CONFIG.map(({ icon: Icon, titleKey, descKey }, i) => (
            <AnimateInView key={titleKey} delay={i * 0.08}>
              <div className="service-card">
                <div className="card-icon-wrapper">
                  <div className="icon-bg"><Icon /></div>
                  <div className="icon-ring" />
                </div>
                <h3 className="card-title">{t(titleKey)}</h3>
                <p className="card-description">{t(descKey)}</p>
                <a href="#contact" className="card-link">
                  {t("services_learn_more")} <FaArrowRight size={12} />
                </a>
              </div>
            </AnimateInView>
          ))}
        </div>

        <div className="services-cta hero-bg-cta">
          <a href="#contact" className="cta-button large-cta">
            <FaCalendarCheck /> {t("services_cta_btn")}
          </a>
        </div>
      </div>
    </section>
  );
}
