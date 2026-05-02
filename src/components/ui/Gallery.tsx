"use client";

import React, { useRef, useState, useCallback } from "react";
import { useInView } from "framer-motion";
import { FaTimes, FaChevronLeft, FaChevronRight, FaExpand } from "react-icons/fa";

// ─── ALL 28 CLINIC IMAGES ──────────────────────────────────────────────────
const ALL_IMAGES = [
  { src: "/images/gallery/ff65b1805bb8b4c720884130602d3d62.jpg", alt: "Dental procedure" },
  { src: "/images/gallery/5d21a1f9ebee13c4932dae01b70daedc.jpg", alt: "Clinic interior" },
  { src: "/images/gallery/798e0021ae49c6e3830c8ea662d93916.jpg", alt: "Treatment room" },
  { src: "/images/gallery/39c9fa3f4a056adde0232bbafcb68b3e.jpg", alt: "Doctor at work" },
  { src: "/images/gallery/34c867a60085e729da647054b931d6ea.jpg", alt: "Clinic setup" },
  { src: "/images/gallery/464b655ab8d6be792b4a28030769a464.jpg", alt: "Patient care" },
  { src: "/images/gallery/vsmile-op.webp", alt: "V Smile Dental Care" },
  { src: "/images/gallery/vsmile-op-2.webp", alt: "V Smile Clinic" },
  { src: "/images/gallery/vsmile-clinic-photo.jpg", alt: "Clinic photo" },
  { src: "/images/gallery/vsmile-clinic-moment.webp", alt: "Clinic moment" },
  { src: "/images/gallery/6d8a855e2b6b4ed5114086e2a61ea0be.jpg", alt: "Dental equipment" },
  { src: "/images/gallery/886bf73ea0bc6278e666fe21a1d4f76c.jpg", alt: "Clinic room" },
  { src: "/images/gallery/864c77472fa5959fe88061b7415ba555.jpg", alt: "Medical procedure" },
  { src: "/images/gallery/4e958c17637a90249c7a01a797501d02.jpg", alt: "Dental checkup" },
  { src: "/images/gallery/6c5bd6aacb7623b4e5bb7386543584af.jpg", alt: "Clinic area" },
  { src: "/images/gallery/6d5d0f7e03c4968635ed68d4a7220c0d.jpg", alt: "Treatment room 2" },
  { src: "/images/gallery/d96d4059f700d91539dbe0aa7443cb76.jpg", alt: "Clinic photo" },
  { src: "/images/gallery/d77885a9f05b54e124a0e711a9ac9ca9.jpg", alt: "Dental care" },
  { src: "/images/gallery/bae72cef7f1adf3f567ccae8d552298a.jpg", alt: "Clinic area 2" },
  { src: "/images/gallery/c571ad6db35f97407440f2bfd9621e36.jpg", alt: "Medical tools" },
  { src: "/images/gallery/ed76d7b6d7b959593e2fcbd430bc372c.jpg", alt: "Dental session" },
  { src: "/images/gallery/a8fb627136dc3758dba813583abfa8db.jpg", alt: "Clinic snapshot" },
  { src: "/images/gallery/875ad1c4d4beda9a04fee8d6c0e898dd.jpg", alt: "Clinic view" },
  { src: "/images/gallery/ba0137684d33f6a23cfce5332730fb3f.jpg", alt: "Dental tools" },
  { src: "/images/gallery/b2ecc7c203d55b9745cdad3d5ea6fc71.jpg", alt: "Clinic space" },
  { src: "/images/gallery/0ed41a69e84bf160533b892f3614926c.jpg", alt: "Patient visit" },
  { src: "/images/gallery/190b7a24179bbdd5240aac382032878f.jpg", alt: "Dental care 2" },
  { src: "/images/gallery/dr%20geetika.jpg", alt: "Dr. Geetika Jain" },
  { src: "/images/gallery/dr.%20prajesh.jpg", alt: "Dr. Prajesh" },
  { src: "/images/gallery/dr.%20preeti.jpg", alt: "Dr. Preeti" },
  { src: "/images/gallery/dr.%20shobhana.jpg", alt: "Dr. Shobhana" },
  { src: "/images/gallery/dr.%20vaibhav.jpg", alt: "Dr. Vaibhav" },
];

const INITIAL_SHOW = 12; // first 12 visible; click "View All" to show the rest

// ─── SINGLE ANIMATED CARD ─────────────────────────────────────────────────
function GalleryCard({
  img, index, onClick,
}: {
  img: { src: string; alt: string };
  index: number;
  onClick: () => void;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      ref={ref}
      className="gallery-card"
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.55s ease ${index * 0.06}s, transform 0.55s ease ${index * 0.06}s`,
      }}
      onClick={onClick}
    >
      {/* skeleton */}
      {!loaded && <div className="gallery-card-skeleton" />}
      <img
        src={img.src}
        alt={img.alt}
        className={`gallery-card-img${loaded ? " loaded" : ""}`}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={(e) => {
          (e.target as HTMLImageElement).src =
            "https://placehold.co/600x400?text=Clinic+Photo";
          setLoaded(true);
        }}
      />
      {/* hover overlay */}
      <div className="gallery-card-overlay">
        <FaExpand size={22} color="#fff" />
        <span>{img.alt}</span>
      </div>
    </div>
  );
}

// ─── LIGHTBOX ─────────────────────────────────────────────────────────────
function Lightbox({
  images, index, onClose, onPrev, onNext,
}: {
  images: typeof ALL_IMAGES;
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="lightbox-backdrop" onClick={onClose}>
      <button className="lightbox-close" onClick={onClose} aria-label="Close">
        <FaTimes size={20} />
      </button>
      <button
        className="lightbox-nav lightbox-prev"
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        aria-label="Previous"
      >
        <FaChevronLeft size={22} />
      </button>
      <div className="lightbox-img-wrap" onClick={(e) => e.stopPropagation()}>
        <img
          src={images[index].src}
          alt={images[index].alt}
          className="lightbox-img"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://placehold.co/1200x800?text=Clinic+Photo";
          }}
        />
        <p className="lightbox-caption">
          {images[index].alt} — {index + 1} / {images.length}
        </p>
      </div>
      <button
        className="lightbox-nav lightbox-next"
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        aria-label="Next"
      >
        <FaChevronRight size={22} />
      </button>
    </div>
  );
}

// ─── MAIN GALLERY SECTION ─────────────────────────────────────────────────
export default function Gallery() {
  const [showAll, setShowAll] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleImages = showAll ? ALL_IMAGES : ALL_IMAGES.slice(0, INITIAL_SHOW);

  // Split into 3 columns (staggered masonry)
  const col1 = visibleImages.filter((_, i) => i % 3 === 0);
  const col2 = visibleImages.filter((_, i) => i % 3 === 1);
  const col3 = visibleImages.filter((_, i) => i % 3 === 2);

  const open = useCallback((imgIndex: number) => setLightboxIdx(imgIndex), []);
  const close = useCallback(() => setLightboxIdx(null), []);
  const prev = useCallback(() =>
    setLightboxIdx((i) => (i !== null ? (i - 1 + ALL_IMAGES.length) % ALL_IMAGES.length : 0)), []);
  const next = useCallback(() =>
    setLightboxIdx((i) => (i !== null ? (i + 1) % ALL_IMAGES.length : 0)), []);

  return (
    <section id="gallery" className="gallery-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle-tag">OUR CLINIC</span>
          <h2 className="section-title text-navy">Clinic Gallery</h2>
          <div className="title-underline" />
          <p className="gallery-section-desc">
            A visual tour of our state-of-the-art facilities, treatment rooms,
            and the care environment at V Smile Dental Care, Meerut.
          </p>
        </div>

        {/* 3-Column Masonry Grid */}
        <div className="gallery-masonry">
          {/* Column 1 */}
          <div className="gallery-col">
            {col1.map((img, i) => {
              const globalIdx = ALL_IMAGES.indexOf(img);
              return (
                <GalleryCard
                  key={img.src}
                  img={img}
                  index={i * 3}
                  onClick={() => open(globalIdx)}
                />
              );
            })}
          </div>
          {/* Column 2 — offset top */}
          <div className="gallery-col gallery-col-offset">
            {col2.map((img, i) => {
              const globalIdx = ALL_IMAGES.indexOf(img);
              return (
                <GalleryCard
                  key={img.src}
                  img={img}
                  index={i * 3 + 1}
                  onClick={() => open(globalIdx)}
                />
              );
            })}
          </div>
          {/* Column 3 — offset more */}
          <div className="gallery-col gallery-col-offset-2">
            {col3.map((img, i) => {
              const globalIdx = ALL_IMAGES.indexOf(img);
              return (
                <GalleryCard
                  key={img.src}
                  img={img}
                  index={i * 3 + 2}
                  onClick={() => open(globalIdx)}
                />
              );
            })}
          </div>
        </div>

        {/* View All toggle */}
        {!showAll && ALL_IMAGES.length > INITIAL_SHOW && (
          <div className="gallery-view-all">
            <button className="gallery-view-btn" onClick={() => setShowAll(true)}>
              View All {ALL_IMAGES.length} Photos
            </button>
          </div>
        )}
        {showAll && (
          <div className="gallery-view-all">
            <button className="gallery-view-btn gallery-collapse-btn" onClick={() => setShowAll(false)}>
              Show Less
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <Lightbox
          images={ALL_IMAGES}
          index={lightboxIdx}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      )}
    </section>
  );
}
