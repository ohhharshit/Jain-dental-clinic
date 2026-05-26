"use client";
import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { FaPhone, FaFacebookF, FaWhatsapp, FaInstagram, FaMoon, FaSun, FaBars, FaTimes, FaGlobe } from "react-icons/fa";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const closeMenu = useCallback(() => setMobileOpen(false), []);

  // Active section + scroll state
  useEffect(() => {
    const sections = ["hero", "about", "services", "testimonials", "gallery", "contact"];
    const topBar = document.querySelector(".top-bar") as HTMLElement | null;

    const onScroll = () => {
      const isScrolled = window.scrollY > 40;
      setScrolled(isScrolled);
      if (topBar) topBar.classList.toggle("hidden", isScrolled);

      const reversed = [...sections].reverse();
      for (const id of reversed) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Dark mode — initialize from localStorage or system preference
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      setDark(true);
    } else if (saved === null && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setDark(true);
    }
  }, []);

  // Dark mode — apply and persist
  useEffect(() => {
    document.documentElement.classList.toggle("dark-theme", dark);
    document.body.classList.toggle("dark-theme", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  // Close menu on Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeMenu(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeMenu]);

  const navItems = [
    { href: "#hero",         label: t("nav_home"),        id: "hero" },
    { href: "#about",        label: t("nav_about"),       id: "about" },
    { href: "#services",     label: t("nav_services"),    id: "services" },
    { href: "#testimonials", label: t("nav_testimonials"),id: "testimonials" },
    { href: "#gallery",      label: t("nav_gallery"),     id: "gallery" },
    { href: "#contact",      label: t("nav_contact"),     id: "contact" },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="top-bar">
        <div className="top-bar-container container">
          <a href="tel:+919027093868" className="top-phone">
            <FaPhone size={14} /> +91-090270 93868
          </a>
          <div className="top-social">
            <span>{t("nav_follow_us")} :</span>
            <a href="https://www.facebook.com/vsmiledentalclinicmrt/?locale=cy_GB" aria-label="Facebook" target="_blank" rel="noopener noreferrer"><FaFacebookF size={16} /></a>
            <a href="https://wa.me/919554999945" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer"><FaWhatsapp size={16} /></a>
            <a href="https://www.instagram.com/clinicvsmiledental?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><FaInstagram size={16} /></a>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <nav className={`navbar${scrolled ? " scrolled" : ""}`} id="navbar" style={{ overflow: "visible" }}>
        <div className="nav-container">
          {/* Brand */}
          <a href="#hero" className="brand" style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none" }}>
            <Image
              src="/images/logo-optimized.webp"
              alt="V Smile Dental Care Logo"
              width={80}
              height={80}
              priority
              style={{ objectFit: "contain", borderRadius: "8px", display: "block", flexShrink: 0 }}
            />
            <span className="brand-vsmile-wrap">
              <Image
                src={dark ? "/images/vsmile-dark.webp" : "/images/vsmile-light.webp"}
                alt="V Smile"
                width={160}
                height={54}
                priority
                className="brand-vsmile-new"
              />
            </span>
          </a>

          {/* Desktop Nav Links */}
          <ul className="nav-links desktop-nav">
            {navItems.map(item => (
              <li key={item.id}>
                <a href={item.href} className={activeSection === item.id ? "active" : ""}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right controls */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {/* Language Switcher */}
            <button
              className="lang-toggle-btn"
              onClick={() => setLanguage(language === "en" ? "hi" : "en")}
              aria-label={language === "en" ? "Switch to Hindi" : "Switch to English"}
              title={language === "en" ? "हिन्दी में बदलें" : "Switch to English"}
            >
              <FaGlobe size={13} />
              <span>{language === "en" ? "हिन्दी" : "EN"}</span>
            </button>
            <button
              className="theme-toggle-btn"
              onClick={() => setDark(d => !d)}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={dark}
              title={dark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {dark ? <FaSun /> : <FaMoon />}
            </button>
            {/* Hamburger – mobile only */}
            <button
              className="mobile-toggle"
              onClick={() => setMobileOpen(o => !o)}
              aria-label="Open Menu"
              aria-expanded={mobileOpen}
            >
              <FaBars />
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile Drawer ── */}
      {/* Backdrop overlay */}
      <div
        className={`mobile-backdrop${mobileOpen ? " open" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* Slide-in panel */}
      <div
        className={`mobile-drawer${mobileOpen ? " open" : ""}${dark ? " dark" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Drawer header */}
        <div className="drawer-header">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Image
              src="/images/logo-optimized.webp"
              alt="V Smile Logo"
              width={40}
              height={40}
              style={{ objectFit: "contain", borderRadius: "6px" }}
            />
            <span className="brand-vsmile-wrap" style={{ width: "90px", height: "30px" }}>
              <Image
                src={dark ? "/images/vsmile-dark.webp" : "/images/vsmile-light.webp"}
                alt="V Smile"
                width={90}
                height={30}
                style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
              />
            </span>
          </div>
          <button
            className="drawer-close-btn"
            onClick={closeMenu}
            aria-label="Close Menu"
          >
            <FaTimes />
          </button>
        </div>

        {/* Drawer nav links */}
        <nav className="drawer-nav">
          {navItems.map((item, i) => (
            <a
              key={item.id}
              href={item.href}
              className={`drawer-link${activeSection === item.id ? " active" : ""}`}
              onClick={closeMenu}
              style={{ animationDelay: mobileOpen ? `${i * 45}ms` : "0ms" }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Drawer footer – CTA */}
        <div className="drawer-footer">
          <a href="tel:+919027093868" className="drawer-call-btn">
            <FaPhone size={14} />
            <span>+91-090270 93868</span>
          </a>
          <a href="#contact" className="drawer-cta-btn" onClick={closeMenu}>
            {t("nav_book")}
          </a>
        </div>
      </div>
    </>
  );
}
