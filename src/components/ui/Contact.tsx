"use client";
import { useState } from "react";
import { FaLocationDot, FaPhone, FaClock, FaCalendarCheck } from "react-icons/fa6";
import { useLanguage } from "@/context/LanguageContext";

const SERVICES_CONFIG = [
  { key: "service_general_title" },
  { key: "service_cosmetic_title" },
  { key: "service_implants_title" },
  { key: "service_pediatric_title" },
  { key: "service_ortho_title" },
  { key: "service_emergency_title" },
];

type FormState = {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  message: string;
  emergency: boolean;
};

type Errors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = {
  name: "", phone: "", service: "", date: "", time: "", message: "", emergency: false,
};

export default function Contact() {
  const { t, language } = useLanguage();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [btnState, setBtnState] = useState<"idle" | "loading" | "sent">("idle");
  const [toast, setToast] = useState(false);

  const validate = (): boolean => {
    const e: Errors = {};

    if (!form.name.trim()) e.name = "⚠️ " + t("contact_err_name");
    if (!/^[0-9]{10}$/.test(form.phone.trim())) e.phone = "⚠️ " + t("contact_err_phone");
    if (!form.service) e.service = "⚠️ " + t("contact_err_service");
    if (!form.date) {
      e.date = "⚠️ " + t("contact_err_date");
    } else {
      // Validate DD/MM/YYYY format
      const parts = form.date.split("/");
      if (parts.length !== 3 || parts[0].length !== 2 || parts[1].length !== 2 || parts[2].length !== 4) {
        e.date = "⚠️ " + t("contact_err_date");
      } else {
        const [dd, mm, yyyy] = parts.map(Number);
        const parsed = new Date(yyyy, mm - 1, dd);
        const today = new Date(); today.setHours(0,0,0,0);
        if (isNaN(parsed.getTime()) || parsed < today) {
          e.date = "⚠️ " + t("contact_err_date");
        }
      }
    }
    if (!form.time) e.time = "⚠️ " + t("contact_err_time");

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setBtnState("loading");

    const requestedOn = form.date;
    const requestedAt = form.time;
    const serviceName = t(form.service);

    // WhatsApp number (without + prefix, country code included)
    const whatsappNumber = "919554999945";

    // Build a clean WhatsApp message
    const waMessage = encodeURIComponent(
      `📋 *New Appointment Request*\n\n` +
      `👤 *Name:* ${form.name}\n` +
      `📞 *Phone:* ${form.phone}\n` +
      `🦷 *Service:* ${serviceName}\n` +
      `📅 *Date:* ${requestedOn}\n` +
      `🕐 *Time:* ${requestedAt}\n` +
      `${form.emergency ? "🚨 *Emergency:* Yes\n" : ""}` +
      `${form.message ? `📝 *Notes:* ${form.message}\n` : ""}` +
      `\n---\n_Sent from V Smile Dental Care website_`
    );

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${waMessage}`;

    // Open WhatsApp synchronously (must be in the same event-handler call stack
    // to avoid browser popup blockers). Fallback to top-level redirect if blocked.
    const newTab = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    if (!newTab || newTab.closed || typeof newTab.closed === "undefined") {
      // Popup was blocked — navigate the current tab as a reliable fallback
      window.location.href = whatsappUrl;
    }

    setBtnState("sent");
    setToast(true);
    setTimeout(() => setToast(false), 5000);
    setTimeout(() => {
      setForm(EMPTY);
      setErrors({});
      setBtnState("idle");
    }, 3000);
  };

  const field = (key: keyof FormState, value: string | boolean) =>
    setForm(f => ({ ...f, [key]: value }));

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="appointment-card">

          {/* ── Left Info Panel ── */}
          <div className="appointment-info">
            <FaCalendarCheck size={32} style={{ color: "var(--accent-teal)", marginBottom: 20 }} />
            <h2 className="appointment-title">{t("contact_title")}</h2>
            <p className="appointment-desc">
              {t("contact_desc")}
            </p>
            <ul className="appointment-details">
              <li><FaLocationDot color="var(--accent-teal)" style={{ flexShrink: 0 }} /> Parshvnath Residency, Exotica, A-43, Canal Rd, Meerut, UP 250001</li>
              <li><FaPhone color="var(--accent-teal)" style={{ flexShrink: 0 }} /> +91-090270 93868</li>
              <li><FaClock color="var(--accent-teal)" style={{ flexShrink: 0 }} /> {t("contact_mon_sat")}</li>
            </ul>
            <div className="decor-triangle" />
          </div>

          {/* ── Right Form ── */}
          <div className="appointment-form-wrapper">
            <form id="booking-form" className="appointment-form" onSubmit={handleSubmit} noValidate>

              {/* Full Name */}
              <div className="form-group">
                <input
                  type="text"
                  placeholder={t("contact_placeholder_name")}
                  value={form.name}
                  onChange={e => field("name", e.target.value)}
                />
                {errors.name && <span className="error-msg">{errors.name}</span>}
              </div>

              {/* Phone */}
              <div className="form-group">
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder={t("contact_placeholder_phone")}
                  value={form.phone}
                  onChange={e => {
                    const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                    field("phone", val);
                  }}
                  maxLength={10}
                />
                {errors.phone && <span className="error-msg">{errors.phone}</span>}
              </div>

              {/* Select a Service — full width */}
              <div className="form-group">
                <select
                  value={form.service}
                  onChange={e => field("service", e.target.value)}
                >
                  <option value="" disabled>{t("contact_placeholder_service")}</option>
                  {SERVICES_CONFIG.map(s => (
                    <option key={s.key} value={s.key}>{t(s.key)}</option>
                  ))}
                </select>
                {errors.service && <span className="error-msg">{errors.service}</span>}
              </div>

              {/* Date — full width */}
              <div className="form-group">
                <input
                  type="text"
                  placeholder="DD/MM/YYYY"
                  value={form.date}
                  onChange={e => {
                    const raw = e.target.value.replace(/\D/g, "").slice(0, 8);
                    let formatted = raw;
                    if (raw.length > 4) formatted = raw.slice(0, 2) + "/" + raw.slice(2, 4) + "/" + raw.slice(4);
                    else if (raw.length > 2) formatted = raw.slice(0, 2) + "/" + raw.slice(2);
                    field("date", formatted);
                  }}
                  maxLength={10}
                  inputMode="numeric"
                  style={{ minHeight: "51px" }}
                />
                {errors.date && <span className="error-msg">{errors.date}</span>}
              </div>

              {/* Preferred Time — full width */}
              <div className="form-group">
                <select
                  value={form.time}
                  onChange={e => field("time", e.target.value)}
                >
                  <option value="" disabled>{t("contact_label_time")}</option>
                  <option value="Morning (10:00 AM – 12:00 PM)">Morning (10:00 AM – 12:00 PM)</option>
                  <option value="Afternoon (12:00 PM – 2:00 PM)">Afternoon (12:00 PM – 2:00 PM)</option>
                  <option value="Evening (5:00 PM – 8:00 PM)">Evening (5:00 PM – 8:00 PM)</option>
                </select>
                {errors.time && <span className="error-msg">{errors.time}</span>}
              </div>

              {/* Notes */}
              <div className="form-group">
                <textarea
                  placeholder={t("contact_notes")}
                  value={form.message}
                  onChange={e => field("message", e.target.value)}
                  rows={4}
                  style={{ resize: "vertical", minHeight: "110px" }}
                />
              </div>

              {/* Emergency Checkbox */}
              <div className="checkbox-group">
                <input
                  type="checkbox"
                  id="emergency"
                  checked={form.emergency}
                  onChange={e => field("emergency", e.target.checked)}
                />
                <label htmlFor="emergency">{t("contact_emergency_label")}</label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className={`submit-btn${btnState === "sent" ? " submit-btn-success" : ""}`}
                disabled={btnState !== "idle"}
              >
                {btnState === "idle" && t("contact_btn_submit")}
                {btnState === "loading" && t("contact_btn_loading")}
                {btnState === "sent" && t("contact_btn_sent")}
              </button>

            </form>
          </div>
        </div>

        {/* Toast Notification */}
        {toast && (
          <div className="toast-show">
            <div className="toast-icon">💬</div>
            <div className="toast-content">
              <h4>{t("contact_toast_title")}</h4>
              <p>{t("contact_toast_desc")}</p>
              <span className="toast-sub">{t("contact_toast_sub")} +91-090270 93868</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
