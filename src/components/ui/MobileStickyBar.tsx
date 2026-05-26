"use client";
import { useState, useEffect } from "react";
import { FaPhone, FaCalendarCheck } from "react-icons/fa6";
import { useLanguage } from "@/context/LanguageContext";

export default function MobileStickyBar() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Show after scrolling past the hero (approx 2000px)
      setVisible(window.scrollY > 2000);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="mobile-sticky-bar">
      <a href="tel:+919027093868" className="sticky-bar-btn sticky-bar-call">
        <FaPhone size={16} />
        <span>{t("sticky_call")}</span>
      </a>
      <a href="#contact" className="sticky-bar-btn sticky-bar-book">
        <FaCalendarCheck size={16} />
        <span>{t("sticky_book")}</span>
      </a>
    </div>
  );
}
