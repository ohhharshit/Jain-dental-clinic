import { FaWandMagicSparkles, FaTooth, FaTeeth, FaChild, FaTeethOpen, FaKitMedical, FaCalendarCheck, FaArrowRight } from "react-icons/fa6";

const services = [
  { icon: FaWandMagicSparkles, title: "Cosmetic Dentistry", desc: "Enhance your smile with our premium veneers, professional whitening, and comprehensive smile makeovers." },
  { icon: FaTooth, title: "General Dentistry", desc: "Complete oral health preservation including regular checkups, precise cleanings, and advanced cavity treatments." },
  { icon: FaTeeth, title: "Dental Implants", desc: "Permanent, natural-looking tooth replacements to restore functionality and aesthetic confidence seamlessly." },
  { icon: FaChild, title: "Pediatric Care", desc: "Specialized, gentle dental care designed to build a foundation of lifelong oral health for your little ones." },
  { icon: FaTeethOpen, title: "Orthodontics", desc: "State-of-the-art clear aligners and traditional braces to achieve perfectly aligned, beautiful smiles." },
  { icon: FaKitMedical, title: "Emergency Care", desc: "Prompt, expert intervention for dental emergencies when you need immediate relief and professional treatment." },
];

export default function Services() {
  return (
    <section id="services" className="services-section section-standard">
      <div className="services-container">
        <div className="section-header">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle" style={{ color: "var(--text-muted)", maxWidth: 600, margin: "0 auto 16px" }}>
            Comprehensive dental care tailored to your needs — from routine checkups to advanced cosmetic procedures.
          </p>
          <div className="title-underline" />
        </div>

        <div className="services-grid">
          {services.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="service-card">
              <div className="card-icon-wrapper">
                <div className="icon-bg"><Icon /></div>
                <div className="icon-ring" />
              </div>
              <h3 className="card-title">{title}</h3>
              <p className="card-description">{desc}</p>
              <a href="#contact" className="card-link">Learn More <FaArrowRight size={12} /></a>
            </div>
          ))}
        </div>

        <div className="services-cta hero-bg-cta">
          <a href="#contact" className="cta-button large-cta">
            <FaCalendarCheck /> Book a Free Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
