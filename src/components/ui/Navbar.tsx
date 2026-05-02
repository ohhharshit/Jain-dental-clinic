"use client";
import { useEffect, useState } from "react";
import { FaPhone, FaFacebookF, FaYoutube, FaInstagram, FaMoon, FaSun, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  // Fix #1 – active-section detection: don't mutate the array with .reverse()
  useEffect(() => {
    const sections = ["hero", "about", "services", "testimonials", "gallery", "contact"];
    const topBar = document.querySelector(".top-bar") as HTMLElement | null;

    const onScroll = () => {
      const isScrolled = window.scrollY > 40;
      setScrolled(isScrolled);

      // Fix #1: hide top-bar when scrolled so navbar can rise to top without cropping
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

  // Fix #2 – dark mode: toggle class on <html> (more reliable than body for Next.js)
  useEffect(() => {
    document.documentElement.classList.toggle("dark-theme", dark);
    document.body.classList.toggle("dark-theme", dark);
  }, [dark]);

  const navItems = [
    { href: "#hero", label: "Home", id: "hero" },
    { href: "#about", label: "About", id: "about" },
    { href: "#services", label: "Treatments", id: "services" },
    { href: "#testimonials", label: "Testimonial", id: "testimonials" },
    { href: "#gallery", label: "Gallery", id: "gallery" },
    { href: "#contact", label: "Contact Us", id: "contact" },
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
            <span>Follow us :</span>
            <a href="#" aria-label="Facebook"><FaFacebookF size={16} /></a>
            <a href="#" aria-label="YouTube"><FaYoutube size={16} /></a>
            <a href="#" aria-label="Instagram"><FaInstagram size={16} /></a>
          </div>
        </div>
      </div>

      {/* Navbar – Fix #1: overflow:visible so dropdown/mobile menu is never clipped */}
      <nav className={`navbar${scrolled ? " scrolled" : ""}`} id="navbar" style={{ overflow: "visible" }}>
        <div className="nav-container">
          <a href="#hero" className="brand" style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo.png"
              alt="V Smile Dental Care Logo"
              width={68}
              height={68}
              style={{ objectFit: "contain", borderRadius: "8px", display: "block", flexShrink: 0 }}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={dark ? "/images/V SMILE DARK MODE.png" : "/images/V SMILE NEW.png"}
              alt="V Smile"
              className="brand-vsmile-new"
            />
          </a>

          {/* Desktop Nav */}
          <ul className="nav-links" style={{ display: "flex" }}>
            {navItems.map(item => (
              <li key={item.id}>
                <a href={item.href} className={activeSection === item.id ? "active" : ""}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <button
              className="theme-toggle-btn"
              onClick={() => setDark(d => !d)}
              aria-label="Toggle Theme"
              title={dark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {dark ? <FaSun /> : <FaMoon />}
            </button>
            <button className="mobile-toggle" onClick={() => setMobileOpen(o => !o)} aria-label="Toggle Menu">
              {mobileOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <ul className="nav-links open" onClick={() => setMobileOpen(false)}>
            {navItems.map(item => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={activeSection === item.id ? "active" : ""}
                  style={{ display: "block", padding: "12px 0" }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </>
  );
}
