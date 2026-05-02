"use client";
import { useEffect, useRef, useState } from "react";

const FRAME_COUNT = 151;
const FRAME_PATH = (n: number) =>
  `/images/hero-360.webm/ezgif-frame-${String(n).padStart(3, "0")}.jpg`;

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameRef = useRef(0);
  const [showPrompt, setShowPrompt] = useState(true);
  const [isPastHero, setIsPastHero] = useState(false);
  const [overlayOpacity, setOverlayOpacity] = useState([1, 0, 0]);
  const [overlay3Y, setOverlay3Y] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (imagesRef.current[frameRef.current]?.complete) drawFrame(frameRef.current);
    };
    window.addEventListener("resize", resize);
    resize();

    function drawFrame(idx: number) {
      const img = imagesRef.current[idx];
      if (!img?.complete || !img.naturalWidth) return;
      const { width: cw, height: ch } = canvas;
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * scale, h = img.naturalHeight * scale;
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    }

    let loaded = 0;
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = FRAME_PATH(i + 1);
      img.onload = () => { if (++loaded === 1) drawFrame(0); };
      imagesRef.current[i] = img;
    }

    const section = document.getElementById("hero")!;

    const onScroll = () => {
      const sectionTop = section.offsetTop;
      const scrolled = window.scrollY - sectionTop;
      const sectionHeight = section.offsetHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(1, scrolled / sectionHeight));

      // Fix #2: if user has scrolled PAST the hero section entirely, hide everything
      const pastHero = window.scrollY > section.offsetTop + section.offsetHeight;
      if (pastHero) {
        setIsPastHero(true);
        setOverlayOpacity([0, 0, 0]);
        setShowPrompt(false);
        return;
      }
      setIsPastHero(false);

      const frameIdx = Math.min(FRAME_COUNT - 1, Math.floor(progress * FRAME_COUNT));
      if (frameIdx !== frameRef.current) {
        frameRef.current = frameIdx;
        drawFrame(frameIdx);
      }

      const third = 1 / 3;
      const blend = 0.06;
      const newOpacity = [0, 0, 0];

      for (let i = 0; i < 3; i++) {
        const start = i * third;
        const end = (i + 1) * third;
        if (progress < start - blend) {
          newOpacity[i] = 0;
        } else if (progress < start + blend) {
          newOpacity[i] = (progress - (start - blend)) / (2 * blend);
        } else if (progress < end - blend) {
          newOpacity[i] = 1;
        } else if (progress < end + blend) {
          newOpacity[i] = 1 - (progress - (end - blend)) / (2 * blend);
        } else {
          newOpacity[i] = 0;
        }
        newOpacity[i] = Math.max(0, Math.min(1, newOpacity[i]));
      }

      setOverlayOpacity([...newOpacity]);

      const phase3Start = 2 * third;
      if (progress >= phase3Start) {
        const phase3Progress = (progress - phase3Start) / third;
        setOverlay3Y(20 - phase3Progress * 40);
      } else {
        setOverlay3Y(20);
      }

      if (scrolled > 50) setShowPrompt(false);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const overlayBaseStyle = (idx: number): React.CSSProperties => ({
    opacity: overlayOpacity[idx],
    visibility: overlayOpacity[idx] > 0.01 ? "visible" : "hidden",
    transition: "opacity 0.15s ease-out",
  });

  return (
    <section id="hero" className="hero-section">
      <canvas ref={canvasRef} id="hero-canvas" />
      {/* Fix #2: hide overlay entirely when past hero so it never bleeds onto footer */}
      <div className="canvas-overlay" style={{ display: isPastHero ? "none" : "block" }} />
      <div className="hero-content">
        {/* Overlay 1 – left aligned */}
        <div className="text-overlay overlay-1" id="overlay-1" style={overlayBaseStyle(0)}>
          <h1>Welcome to Precision Dentistry</h1>
          <p>V SMILE DENTAL CARE</p>
        </div>

        {/* Overlay 2 – right aligned */}
        <div className="text-overlay overlay-2" id="overlay-2" style={overlayBaseStyle(1)}>
          <h2>Excellence in <span style={{ color: "var(--accent-teal)" }}>Every Smile</span></h2>
          <p>Your smile, our priority</p>
        </div>

        {/* Overlay 3 – centre, with parallax drift */}
        <div
          className="text-overlay overlay-3"
          id="overlay-3"
          style={{
            ...overlayBaseStyle(2),
            transform: `translateY(calc(-50% + ${overlay3Y}px))`,
          }}
        >
          <h2 style={{ fontSize: "clamp(32px,5vw,64px)", lineHeight: 1.1, marginBottom: 30 }}>
            State-of-the-Art Facilities<br />&amp; Expert Care
          </h2>
          <div className="fancy-button-outer animate-ready">
            <a href="#contact" className="fancy-button">
              <span>Schedule Appointment</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </div>

      {showPrompt && (
        <div className="scroll-prompt">
          <span>Scroll</span>
          <span style={{ fontSize: "1.2rem" }}>↓</span>
        </div>
      )}
    </section>
  );
}
