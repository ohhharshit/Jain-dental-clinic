"use client";
import { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { useLanguage } from "@/context/LanguageContext";

export default function WhatsAppButton() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Show after scrolling past the hero section
    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    // Also show after a short delay even without scroll (for mobile users)
    const timer = setTimeout(() => setVisible(true), 3000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
  }, []);

  const encodedMsg = encodeURIComponent(t("whatsapp_msg"));

  return (
    <a
      href={`https://wa.me/919554999945?text=${encodedMsg}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`whatsapp-fab${visible ? " visible" : ""}`}
      aria-label={t("whatsapp_title")}
      title={t("whatsapp_title")}
    >
      <FaWhatsapp size={28} />
      <span className="whatsapp-fab-label">{t("whatsapp_fab_label")}</span>
    </a>
  );
}
