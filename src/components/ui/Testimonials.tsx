"use client";
import { useState } from "react";
import { FaStar, FaRegStar, FaArrowDown } from "react-icons/fa";

interface Review {
  initial: string;
  name: string;
  stars: number;
  text: string;
  reply?: string;
  avatarClass?: string;
  hidden?: boolean;
}

const reviews: Review[] = [
  { initial:"R", name:"RAJU P", stars:5, text:"I had an amazing experience at JAIN Dental Clinic. From the moment I walked in, the clinic was exceptionally clean and hygienic. The front desk staff were so welcoming and organized, and the entire team made me feel comfortable." },
  { initial:"G", name:"Raojii GAMING", stars:4, text:"I took my mother to Jain Dental Clinic for few new dental caps, and everything went perfectly. Dr.Geetika Jain and the staff were professional, gentle, and the results look great.", avatarClass:"bg-teal" },
  { initial:"K", name:"Khushi Kapoor", stars:5, text:"Coming here was an amazing and incredible experience. I would recommend everyone who is afraid of pain please visit here you will get hands down the best treatment.", avatarClass:"bg-dark" },
  { initial:"M", name:"Mayank Sharma", stars:4, text:"I have visited here for my Mother and Father tooth extraction. Doctor is very attentive. Recommended for people looking for a good dentist in Meerut." },
  { initial:"M", name:"Mohd Abid", stars:5, text:"Thanks a lot to Dr. Geetika, I had a wonderful experience. She is very professional, caring, and makes you feel comfortable throughout the treatment.", avatarClass:"bg-teal", hidden:true },
  { initial:"S", name:"Saksham Jain", stars:4, text:"The treatment services are very good and Dr. Geetika Jain is nice and polite. Overall good experience. I had dental phobia and was scared to get a root canal but I barely felt any pain.", hidden:true },
  { initial:"N", name:"Nidhi Jain", stars:5, text:"Dr Geetika is a very professional and sweet doctor. She gave treatment to my daughter like a game. She was very happy with the treatment, it was a very easy going process. Thanks", avatarClass:"bg-dark", hidden:true },
  { initial:"P", name:"Pooja Kdwaliya", stars:5, text:"Awesome experience. Never seen such a concerned doctor about her patients. Very reliable trustworthy doctor. Best dentist, highly recommended.", hidden:true },
  { initial:"C", name:"charu jain", stars:4, text:"Very supportive and professional doctor. Good care is taken about sanitisation of clinic too. Fully satisfied 👍", avatarClass:"bg-teal", hidden:true },
  { initial:"V", name:"vinamra jain", stars:5, text:"I highly recommend Dr. Geetika for exceptional dental care. Their expertise is evident in every visit, and they always take the time to explain procedures thoroughly.", hidden:true },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="stars">
      {[1,2,3,4,5].map(i => i <= count
        ? <FaStar key={i} />
        : <FaRegStar key={i} />
      )}
    </div>
  );
}

function TestimonialCard({ r }: { r: Review }) {
  return (
    <div className="testimonial-card">
      <div className="testimonial-header">
        <div className={`testimonial-avatar${r.avatarClass ? " "+r.avatarClass : ""}`}>{r.initial}</div>
        <div className="testimonial-meta">
          <h4>{r.name}</h4>
          <Stars count={r.stars} />
        </div>
      </div>
      <p className="testimonial-text">&quot;{r.text}&quot;</p>
      {r.reply && <div className="owner-reply"><strong>Reply from owner:</strong> {r.reply}</div>}
    </div>
  );
}

export default function Testimonials() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? reviews : reviews.filter(r => !r.hidden);

  // Fix #4: Use a 3-column grid instead of CSS columns.
  // CSS `columns` causes reflow/repaint on hover → cards flicker.
  // With grid each card is in its own stable grid cell — no reflow.
  const col1 = visible.filter((_, i) => i % 3 === 0);
  const col2 = visible.filter((_, i) => i % 3 === 1);
  const col3 = visible.filter((_, i) => i % 3 === 2);

  return (
    <section id="testimonials" className="testimonials-section section-standard">
      <div className="container">
        <div className="section-header" style={{ textAlign:"center" }}>
          <h2 className="section-title text-navy">What Our Patients Say</h2>
          <div className="title-underline" />
        </div>

        {/* 3-column grid layout — no CSS columns, no reflow flicker */}
        <div className="testimonials-grid">
          <div className="testimonials-col">
            {col1.map((r, i) => <TestimonialCard key={i} r={r} />)}
          </div>
          <div className="testimonials-col">
            {col2.map((r, i) => <TestimonialCard key={i} r={r} />)}
          </div>
          <div className="testimonials-col">
            {col3.map((r, i) => <TestimonialCard key={i} r={r} />)}
          </div>
        </div>

        {!showAll && (
          <div className="view-all-container">
            <button
              onClick={() => setShowAll(true)}
              className="cta-button"
              style={{
                background: "transparent",
                border: "2px solid var(--accent-teal)",
                color: "var(--accent-teal)",
                boxShadow: "none",
                fontWeight: 700,
              }}
            >
              Read All Reviews <FaArrowDown />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
