"use client";
import { useState } from "react";
import { FaLocationDot, FaPhone, FaClock, FaCalendarCheck } from "react-icons/fa6";

export default function Contact() {
  const [form, setForm] = useState({ name:"", phone:"", service:"", date:"", time:"", message:"", emergency:false });
  const [toast, setToast] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Full Name: ${form.name}%0APhone: ${form.phone}%0AService: ${form.service}%0ADate: ${form.date}%0ATime: ${form.time}%0ANotes: ${form.message}%0AEmergency: ${form.emergency ? "Yes" : "No"}`;
    window.location.href = `mailto:yashsingh@vsmiledental.co.in?subject=Appointment Request - ${form.name}&body=${body}`;
    setToast(true);
    setTimeout(() => setToast(false), 5000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        {/* Fix #5: symmetric grid — equal columns, same padding both sides */}
        <div className="appointment-card">
          {/* Left Info */}
          <div className="appointment-info">
            <FaCalendarCheck size={32} style={{ color:"var(--accent-teal)", marginBottom:20 }} />
            <h2 className="appointment-title">Book Your Appointment for a Better Smile</h2>
            <p className="appointment-desc">Through our expert care, we spread confidence and support to patients seeking healthy, beautiful smiles.</p>
            <ul className="appointment-details">
              <li><FaLocationDot color="var(--accent-teal)" style={{ flexShrink:0 }} /> Canal Rd, Kunadi, Meerut, Uttar Pradesh</li>
              <li><FaPhone color="var(--accent-teal)" style={{ flexShrink:0 }} /> +91-090270 93868</li>
              <li><FaClock color="var(--accent-teal)" style={{ flexShrink:0 }} /> Mon-Sat: 10AM–8PM</li>
            </ul>
            <div className="decor-triangle" />
          </div>

          {/* Right Form */}
          <div className="appointment-form-wrapper">
            <form id="booking-form" className="appointment-form" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <input type="text" placeholder="Full Name" required value={form.name} onChange={e => setForm(f=>({...f,name:e.target.value}))} />
              </div>
              <div className="form-group">
                <input type="tel" placeholder="Phone Number" required value={form.phone} onChange={e => setForm(f=>({...f,phone:e.target.value}))} />
              </div>
              <div className="form-group">
                <select required value={form.service} onChange={e => setForm(f=>({...f,service:e.target.value}))}>
                  <option value="" disabled>Select a Service</option>
                  {["Teeth Whitening","Orthodontics","Cosmetic Dentistry","Preventive Care","Dental Implants","Root Canal Therapy","Periodontal Therapy","Oral Surgery","General Checkup"].map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <input type="date" required value={form.date} onChange={e => setForm(f=>({...f,date:e.target.value}))} />
                </div>
                <div className="form-group">
                  <select required value={form.time} onChange={e => setForm(f=>({...f,time:e.target.value}))}>
                    <option value="" disabled>Preferred Time</option>
                    <option value="Morning">Morning (10:00 AM - 12:00 PM)</option>
                    <option value="Afternoon">Afternoon (12:00 PM - 2:00 PM)</option>
                    <option value="Evening">Evening (5:00 PM - 8:00 PM)</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <input type="text" placeholder="Any specific notes or pain point..." value={form.message} onChange={e => setForm(f=>({...f,message:e.target.value}))} />
              </div>
              <div className="checkbox-group">
                <input type="checkbox" id="emergency" checked={form.emergency} onChange={e => setForm(f=>({...f,emergency:e.target.checked}))} />
                <label htmlFor="emergency">This is an emergency (severe pain, swelling, trauma)</label>
              </div>
              <button type="submit" className="submit-btn">Book Now</button>
            </form>
          </div>
        </div>

        {/* Toast */}
        {toast && (
          <div className="toast-show">
            <div className="toast-icon">✉️</div>
            <div className="toast-content">
              <h4>Mail App Opened!</h4>
              <p>Your appointment request email has been pre-filled. Just hit Send — we&apos;ll confirm your slot shortly!</p>
              <span className="toast-sub">📞 Or call us: +91-090270 93868</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
