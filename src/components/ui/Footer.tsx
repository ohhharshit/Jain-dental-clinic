"use client";
import Image from "next/image";
import { FaLocationDot, FaPhone, FaClock } from "react-icons/fa6";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaChevronRight, FaArrowUp } from "react-icons/fa6";
import { useLanguage } from "@/context/LanguageContext";

const socialLinks = [
  { Icon: FaFacebookF, href: "https://www.facebook.com/vsmiledentalclinicmrt/?locale=cy_GB", label: "Facebook" },
  { Icon: FaWhatsapp, href: "https://wa.me/919554999945", label: "WhatsApp" },
  { Icon: FaInstagram, href: "https://www.instagram.com/clinicvsmiledental?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==", label: "Instagram" },
];

export default function Footer() {
  const { t } = useLanguage();

  return (
    <>
      {/* ── Find Us — themed with navy bg, teal accents, glowing cards ── */}
      <section id="find-us" className="find-us-section-themed">
        <div className="container">
          <div className="section-tag-row">
            <span className="line-teal" />
            <span className="section-tag-teal">{t("nav_find_us")}</span>
            <span className="line-teal" />
          </div>
          <h2 className="find-us-title">Find Us in Meerut</h2>

          <div className="find-cards-row">
            {/* Address */}
            <div className="find-card-themed">
              <div className="find-card-icon-wrap">
                <FaLocationDot size={22} />
              </div>
              <h4>{t("footer_address_heading")}</h4>
              <p>Parshvnath Residency, Exotica,<br />A-43, Canal Rd,<br />Meerut, Uttar Pradesh 250001</p>
              <a
                href="https://maps.google.com/?q=V+Smile+Dental+Care+Meerut"
                target="_blank"
                rel="noopener noreferrer"
                className="find-card-link"
              >
                {t("footer_directions")}
              </a>
            </div>

            {/* Phone */}
            <div className="find-card-themed find-card-featured">
              <div className="find-card-icon-wrap featured">
                <FaPhone size={22} />
              </div>
              <h4>{t("footer_call_heading")}</h4>
              <p className="find-card-phone">+91-090270 93868</p>
              <a href="tel:+919027093868" className="find-card-link">
                {t("footer_call_now")}
              </a>
            </div>

            {/* Hours */}
            <div className="find-card-themed">
              <div className="find-card-icon-wrap">
                <FaClock size={22} />
              </div>
              <h4>{t("footer_hours_heading")}</h4>
              <p>{t("footer_hours_days")}</p>
              <p className="find-hours-bold">{t("footer_hours_morning")}</p>
              <p className="find-hours-bold">{t("footer_hours_evening")}</p>
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="find-us-map-wrap">
            <iframe
              title="V Smile Dental Care - Meerut Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3487.2!2d77.7064!3d28.9845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sV+Smile+Dental+Care!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%"
              height="320"
              style={{ border: 0, borderRadius: 16 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* ── Stay Connected — brighter, more vibrant ── */}
      <section className="connect-banner-vivid">
        <div className="connect-glow-orb connect-glow-left" />
        <div className="connect-glow-orb connect-glow-right" />
        <div className="connect-content">
          <h2>{t("footer_connect")}</h2>
          <p>{t("footer_connect_sub")}</p>
          <div className="connect-socials">
            {socialLinks.map(({ Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="social-icon-btn-vivid" aria-label={label}>
                <Icon size={20} />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer-vivid">
        <div className="container footer-inner">
          <div className="footer-grid" style={{ display:"flex", flexWrap:"wrap", gap:40, marginBottom:50 }}>
            {/* Col 1 – Brand */}
            <div className="footer-brand-col">
              <div className="footer-logo-row" style={{ alignItems: "center", gap: "14px" }}>
                <Image
                  src="/images/logo-optimized.webp"
                  alt="V Smile Logo"
                  width={66}
                  height={66}
                  loading="lazy"
                  style={{ objectFit: "contain", borderRadius: "8px", flexShrink: 0 }}
                />
                <Image
                  src="/images/vsmile-dark.webp"
                  alt="V Smile"
                  width={140}
                  height={47}
                  loading="lazy"
                  className="footer-vsmile-new"
                />
              </div>
              <p className="footer-tagline">{t("footer_tagline")}</p>
              <p className="footer-about-text">
                {t("footer_about_text")}
              </p>
              <div className="footer-stats">
                {[[t("stats_patients_val") || "5000+", t("stats_patients")], [t("stats_years_val") || "15+", t("stats_years")], [t("stats_treatments_val") || "10+", t("stats_treatments")]].map(([n, l]) => (
                  <div key={l} className="footer-stat-item">
                    <span className="stat-num">{n}</span>
                    <span className="stat-label">{l}</span>
                  </div>
                ))}
              </div>
              <div className="footer-social-row">
                {socialLinks.map(({ Icon, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label={label}>
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Col 2 – Quick Links */}
            <div className="footer-links-col">
              <h4 className="footer-col-heading">{t("footer_quick_links")}</h4>
              <ul>
                {[["#hero", t("nav_home")], ["#about", t("nav_about")], ["#services", t("nav_services")], ["#testimonials", t("nav_testimonials")], ["#gallery", t("nav_results")], ["#contact", t("nav_contact")]].map(([h, l]) => (
                  <li key={l}>
                    <a href={h} className="footer-nav-link">
                      <FaChevronRight size={10} color="var(--accent-teal)" /> {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3 – Services */}
            <div className="footer-links-col">
              <h4 className="footer-col-heading">{t("footer_our_services")}</h4>
              <ul>
                {["service_cosmetic_title", "service_general_title", "service_implants_title", "service_pediatric_title", "service_ortho_title", "service_emergency_title"].map(key => (
                  <li key={key}>
                    <a href="#services" className="footer-nav-link">
                      <FaChevronRight size={10} color="var(--accent-teal)" /> {t(key)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4 – Contact */}
            <div className="footer-links-col">
              <h4 className="footer-col-heading">{t("nav_contact")}</h4>
              <ul className="footer-contact-list">
                <li>
                  <FaLocationDot color="var(--accent-teal)" style={{ flexShrink:0, marginTop:3 }} />
                  <span>Canal Rd, Meerut, UP 250001</span>
                </li>
                <li>
                  <FaPhone color="var(--accent-teal)" style={{ flexShrink:0 }} />
                  <a href="tel:+919027093868" className="footer-contact-link">+91-090270 93868</a>
                </li>
                <li>
                  <FaClock color="var(--accent-teal)" style={{ flexShrink:0, marginTop:3 }} />
                  <span>{t("contact_mon_sat")}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="footer-bottom-bar">
            <p>{t("footer_copyright")}</p>
            <button
              onClick={() => window.scrollTo({ top:0, behavior:"smooth" })}
              className="back-to-top-btn"
              aria-label="Back to top"
            >
              <FaArrowUp size={16} color="var(--primary-navy)" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
