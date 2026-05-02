"use client";
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const faqs = [
  { q: "Is root canal treatment painful at Jain Dental Clinic?", a: "No, with our advanced techniques and effective local anesthesia, root canal treatments at Jain Dental Clinic are generally as painless as getting a normal filling. Patient comfort is Dr. Geetika's highest priority." },
  { q: "How long does a teeth whitening session take?", a: "An in-clinic professional teeth whitening session typically takes between 45 minutes to an hour, offering immediate, visible results. We also provide take-home kits that require a few weeks of consistent use." },
  { q: "Do you offer permanent dental implants?", a: "Yes, we specialize in high-quality dental implants that act as a permanent, natural-looking replacement for missing teeth, restoring both your smile and chewing functionality." },
  { q: "What are your clinic timings in Meerut?", a: "We are open from Monday to Saturday. Our morning hours are 10:00 AM to 2:00 PM, and our evening hours are 5:00 PM to 8:00 PM. We are closed on Sundays." },
  { q: "How do I book an appointment with Dr. Geetika?", a: "You can easily book an appointment by using the \"Book Appointment\" form below, calling us directly, or sending us an email at jaindentalclinic@gmail.com." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="faq-section">
      <div className="container relative">
        <div className="faq-layout">
          <div className="faq-title-box">
            <h2>Got Questions About Our Dental Services?</h2>
            <p style={{ fontSize:"1.1rem", color:"rgba(255,255,255,0.75)", marginBottom:30, lineHeight:1.6 }}>
              Find answers to common questions. Still have questions? Call us!
            </p>
            <a href="tel:+919027093868" style={{ fontSize:"1.2rem", fontWeight:700, color:"var(--accent-teal-bright)", textDecoration:"none" }}>
              Call: +91-090270 93868
            </a>
          </div>

          <div className="faq-accordion-wrapper">
            {faqs.map((item, i) => (
              <div key={i} className="faq-item">
                <button className="faq-question" onClick={() => setOpen(open === i ? null : i)}>
                  {item.q}
                  <FaChevronDown
                    style={{ color:"var(--accent-teal)", flexShrink:0, transition:"transform .3s", transform: open === i ? "rotate(180deg)" : "none" }}
                  />
                </button>
                <div className={`faq-answer${open === i ? " open" : ""}`}>
                  <div className="faq-answer-inner">{item.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
