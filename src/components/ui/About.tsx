"use client";
import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";

export default function About() {
  return (
    <section id="about" className="about-section section-standard">
      <div className="container">
        <div className="about-new-layout">
          {/* Left Visuals */}
          <div className="about-visuals">
            <div className="visuals-col-1">
              <div className="reach-us-card">
                <h3>Reach Us!</h3>
                <p>You can call for any of your query related to dental issues.</p>
                <a href="#contact" className="btn-online">Schedule Appointment</a>
                <a href="tel:+919027093868" className="btn-call">Call For Emergency</a>
              </div>
              <Image
                src="/images/dr. yash.png"
                alt="Dr. Yash Singh"
                width={400}
                height={500}
                className="doc-image"
                onError={(e) => { (e.target as HTMLImageElement).src = "https://placehold.co/400x500?text=Dr.+Yash+Singh"; }}
              />
            </div>
            <div className="visuals-col-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/%23VSmile interior.webp"
                alt="Clinic Interior"
                width={800}
                height={1000}
                className="clinic-interior-img"
                onError={(e) => { (e.target as HTMLImageElement).src = "https://placehold.co/800x1000?text=Clinic+Interior"; }}
              />
            </div>
          </div>

          {/* Right Text */}
          <div className="about-text-content">
            <span className="section-subtitle-tag">REGARDING US</span>
            <h2 className="legacy-title">A Legacy of Precision: Elevating Dental Care in Delhi</h2>
            <p className="bold-intro">
              Our dental clinic is recognized as the most advanced dental clinic &amp; is led by the best dentist,{" "}
              <strong>Dr. Yash Singh</strong>.
            </p>
            <p className="body-text">
              In case you are searching for a highly-skilled dentist with hands-on experience,{" "}
              <strong>V Smile Dental Care</strong> is the answer. Led by Dr. Yash Singh, a renowned Dental
              Surgeon and Cosmetologist, our multi-specialty center has redefined the standard of patient
              satisfaction. We operate on a simple philosophy: clinical excellence should be predictable,
              safe, and driven by specialists.
            </p>
            <p className="body-text">
              As an exclusive advanced facility, we are independently dedicated to upholding the highest
              national benchmarks for patient safety and quality of care. Every treatment plan is guided by
              specialized expertise—including Dr. Prajesh Dubey (Oral &amp; Maxillofacial Surgeon), Dr. Vaibhav
              Mishra (Orthodontist), and our brilliant Endodontists and Periodontists.
            </p>
            <ul className="about-list">
              <li><FaCheckCircle color="var(--accent-teal)" size={20} /> Complete smile makeovers &amp; cosmetological procedures</li>
              <li><FaCheckCircle color="var(--accent-teal)" size={20} /> Advanced root canal and implant therapies</li>
              <li><FaCheckCircle color="var(--accent-teal)" size={20} /> Expert team of MDS specialists on board</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
