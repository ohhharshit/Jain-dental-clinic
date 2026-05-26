"use client";
import Image from "next/image";
import AnimateInView from "./AnimateInView";
import { useLanguage } from "@/context/LanguageContext";

const DOCTORS_CONFIG = [
  {
    name: "Dr. Yash Singh",
    roleKey: "doc_yash_role",
    image: "/images/dr-yash.webp",
    descKey: "doc_yash_desc",
  },
  {
    name: "Dr. Prajesh Dubey",
    roleKey: "doc_prajesh_role",
    image: "/images/dr-prajesh.webp",
    descKey: "doc_prajesh_desc",
  },
  {
    name: "Dr. Preeti Dubey",
    roleKey: "doc_preeti_role",
    image: "/images/dr-preeti.webp",
    descKey: "doc_preeti_desc",
  },
  {
    name: "Dr. Vaibhav Mishra",
    roleKey: "doc_vaibhav_role",
    image: "/images/dr-vaibhav.webp",
    descKey: "doc_vaibhav_desc",
  },
];

export default function DoctorsSection() {
  const { t } = useLanguage();

  return (
    <section id="doctors" className="doctors-section section-standard">
      <div className="container">
        <AnimateInView>
          <div className="section-header">
            <span className="section-subtitle-tag">{t("docs_subtitle")}</span>
            <h2 className="section-title">{t("docs_title")}</h2>
            <div className="title-underline" />
            <p className="doctors-section-desc">
              {t("docs_desc")}
            </p>
          </div>
        </AnimateInView>

        <div className="doctors-grid">
          {DOCTORS_CONFIG.map((doc, i) => (
            <AnimateInView key={doc.name} delay={i * 0.1}>
              <div className="doctor-card">
                <div className="doctor-img-wrap">
                  <Image
                    src={doc.image}
                    alt={doc.name}
                    width={280}
                    height={320}
                    className="doctor-img"
                    loading="lazy"
                  />
                  <div className="doctor-img-overlay" />
                </div>
                <div className="doctor-info">
                  <h3 className="doctor-name">{doc.name}</h3>
                  <span className="doctor-role">{t(doc.roleKey)}</span>
                  <p className="doctor-desc">{t(doc.descKey)}</p>
                </div>
              </div>
            </AnimateInView>
          ))}
        </div>
      </div>
    </section>
  );
}
