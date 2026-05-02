"use client";
import { FaLocationDot, FaPhone, FaClock } from "react-icons/fa6";
import { FaFacebookF, FaInstagram, FaYoutube, FaChevronRight, FaArrowUp } from "react-icons/fa6";

const socialLinks = [
  { Icon: FaFacebookF, href: "https://facebook.com", label: "Facebook" },
  { Icon: FaInstagram, href: "https://instagram.com", label: "Instagram" },
  { Icon: FaYoutube, href: "https://youtube.com", label: "YouTube" },
];

export default function Footer() {
  return (
    <>
      {/* ── Fix #6: Find Us — themed with navy bg, teal accents, glowing cards ── */}
      <section id="gallery" className="find-us-section-themed">
        <div className="container">
          <div className="section-tag-row">
            <span className="line-teal" />
            <span className="section-tag-teal">FIND US</span>
            <span className="line-teal" />
          </div>
          <h2 className="find-us-title">Find Us in Meerut</h2>

          <div className="find-cards-row">
            {/* Address */}
            <div className="find-card-themed">
              <div className="find-card-icon-wrap">
                <FaLocationDot size={22} />
              </div>
              <h4>Clinic Address</h4>
              <p>Parshvnath Residency, Exotica,<br />A-43, Canal Rd, Kunadi,<br />Meerut, Uttar Pradesh 324008</p>
              <a
                href="https://maps.google.com/?q=Jain+Dental+Clinic+Meerut"
                target="_blank"
                rel="noopener noreferrer"
                className="find-card-link"
              >
                Get Directions →
              </a>
            </div>

            {/* Phone */}
            <div className="find-card-themed find-card-featured">
              <div className="find-card-icon-wrap featured">
                <FaPhone size={22} />
              </div>
              <h4>Call Us</h4>
              <p className="find-card-phone">+91-090270 93868</p>
              <a href="tel:+919027093868" className="find-card-link">
                Call Now →
              </a>
            </div>

            {/* Hours */}
            <div className="find-card-themed">
              <div className="find-card-icon-wrap">
                <FaClock size={22} />
              </div>
              <h4>Working Hours</h4>
              <p>Monday – Saturday</p>
              <p className="find-hours-bold">10:00 AM – 2:00 PM</p>
              <p className="find-hours-bold">05:00 PM – 8:00 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Fix #7: Stay Connected — brighter, more vibrant ── */}
      <section className="connect-banner-vivid">
        <div className="connect-glow-orb connect-glow-left" />
        <div className="connect-glow-orb connect-glow-right" />
        <div className="connect-content">
          <h2>Stay Connected With Us</h2>
          <p>Follow us for dental health tips, special offers, and clinic updates.</p>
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

      {/* ── Fix #7: Footer — brighter contrast + all links interactive ── */}
      <footer className="footer-vivid">
        <div className="container footer-inner">
          <div className="footer-grid" style={{ display:"flex", flexWrap:"wrap", gap:40, marginBottom:50 }}>
            {/* Col 1 – Brand */}
            <div className="footer-brand-col">
              <div className="footer-logo-row" style={{ alignItems: "center", gap: "14px" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/logo.png"
                  alt="V Smile Logo"
                  width={66}
                  height={66}
                  style={{ objectFit: "contain", borderRadius: "8px", flexShrink: 0 }}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/V SMILE DARK MODE.png"
                  alt="V Smile"
                  className="footer-vsmile-new"
                />
              </div>
              <p className="footer-tagline">Your Smile, Our Priority</p>
              <p className="footer-about-text">
                Meerut&apos;s trusted multi-specialty dental clinic. Delivering painless treatments and lasting confident smiles since 2010.
              </p>
              <div className="footer-stats">
                {[["5000+","Patients"],["15+","Years"],["10+","Treatments"]].map(([n,l]) => (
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
              <h4 className="footer-col-heading">Quick Links</h4>
              <ul>
                {[["#hero","Home"],["#about","About"],["#services","Treatments"],["#testimonials","Testimonial"],["#gallery","Gallery"],["#contact","Contact Us"]].map(([h,l]) => (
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
              <h4 className="footer-col-heading">Our Services</h4>
              <ul>
                {["Cosmetic Dentistry","General Dentistry","Dental Implants","Pediatric Care","Orthodontics","Emergency Care"].map(s => (
                  <li key={s}>
                    <a href="#services" className="footer-nav-link">
                      <FaChevronRight size={10} color="var(--accent-teal)" /> {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4 – Contact */}
            <div className="footer-links-col">
              <h4 className="footer-col-heading">Contact Us</h4>
              <ul className="footer-contact-list">
                <li>
                  <FaLocationDot color="var(--accent-teal)" style={{ flexShrink:0, marginTop:3 }} />
                  <span>Canal Rd, Kunadi, Meerut, UP</span>
                </li>
                <li>
                  <FaPhone color="var(--accent-teal)" style={{ flexShrink:0 }} />
                  <a href="tel:+919027093868" className="footer-contact-link">+91-090270 93868</a>
                </li>
                <li>
                  <FaClock color="var(--accent-teal)" style={{ flexShrink:0, marginTop:3 }} />
                  <span>Mon-Sat: 10AM - 8PM</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="footer-bottom-bar">
            <p>© 2026 V Smile Dental Care. All Rights Reserved.</p>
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
