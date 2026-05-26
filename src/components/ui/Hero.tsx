"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { useLanguage } from "@/context/LanguageContext";

// ─── DESKTOP ANIMATION CONFIG ──────────────────────────────────────────────
const DESKTOP_FRAME_COUNT = 59;
const DESKTOP_SCROLL_DISTANCE = 2000; // px over which the full sequence plays

// Desktop frames: frame_001.jpg … frame_059.jpg  (underscore, zero-padded to 3 digits)
const DESKTOP_BASE =
  "/images/hero-360%20desktop%20.webm/frames_hero-360%20%20desktop%20mp4_12fps_jpg";
const DESKTOP_FRAME_PATH = (n: number) =>
  `${DESKTOP_BASE}/frame_${String(n).padStart(3, "0")}.jpg`;

// ─── MOBILE ANIMATION CONFIG ───────────────────────────────────────────────
const MOBILE_FRAME_COUNT = 58;
const MOBILE_SCROLL_DISTANCE = 1800; // px over which the full sequence plays

// Mobile frames: frame-001.jpg … frame-058.jpg  (dash, zero-padded to 3 digits)
const MOBILE_BASE =
  "/images/hero%20section%20360%20mobile/frames_hero-360%20mobile.mp4_12fps_jpg";
const MOBILE_FRAME_PATH = (n: number) =>
  `${MOBILE_BASE}/frame-${String(n).padStart(3, "0")}.jpg`;

// ─── LERP CONFIG ────────────────────────────────────────────────────────────
const LERP_FACTOR = 0.08; // lower = smoother/slower, higher = snappier
const LERP_THRESHOLD = 0.001; // stop RAF when diff is below this

// ─── TEXT SECTION CONFIG ────────────────────────────────────────────────────
// Divide scroll progress [0, 1] into 3 named zones.
// Each zone has: [start, end] for "fully visible" range.
// Fade-in starts at sectionStart-FADE and fade-out ends at sectionEnd+FADE.
const FADE_HALF = 0.045; // half-width of the crossfade band
const TEXT_ZONES = [
  { start: 0.0,        end: 0.30 }, // Zone 0: "Welcome to Precision Dentistry"
  { start: 0.35,       end: 0.62 }, // Zone 1: "Excellence in Every Smile"
  { start: 0.68,       end: 0.92 }, // Zone 2: "State-of-the-Art Facilities"
];

// Compute the opacity of a text zone given scroll progress.
// Returns a value 0–1, with smooth ease-in / ease-out at the boundaries.
function zoneOpacity(progress: number, zone: { start: number; end: number }): number {
  const { start, end } = zone;
  const fadeInStart  = start - FADE_HALF;
  const fadeInEnd    = start + FADE_HALF;
  const fadeOutStart = end   - FADE_HALF;
  const fadeOutEnd   = end   + FADE_HALF;

  if (progress <= fadeInStart || progress >= fadeOutEnd) return 0;
  if (progress >= fadeInEnd && progress <= fadeOutStart)  return 1;

  // Fade in
  if (progress < fadeInEnd) {
    const t = (progress - fadeInStart) / (fadeInEnd - fadeInStart);
    return easeInOut(t);
  }
  // Fade out
  const t = (progress - fadeOutStart) / (fadeOutEnd - fadeOutStart);
  return easeInOut(1 - t);
}

function easeInOut(t: number): number {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

// ─── COVER-DRAW HELPER ──────────────────────────────────────────────────────
function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cw: number,
  ch: number,
  cinematicScale = 1.0
) {
  if (!img.naturalWidth || !img.naturalHeight) return;
  const baseScale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
  const scale = baseScale * cinematicScale;
  const w = img.naturalWidth  * scale;
  const h = img.naturalHeight * scale;
  ctx.clearRect(0, 0, cw, ch);
  ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
}

// ─── PRELOAD UTILITY ────────────────────────────────────────────────────────
function preloadFrame(
  src: string,
  imagesArr: (HTMLImageElement | null)[],
  loadedArr: boolean[],
  index: number,
  onFirstFrame?: () => void
) {
  if (imagesArr[index]) return; // already loading/loaded
  const img = new Image();
  img.decoding = "async";
  img.src = src;
  imagesArr[index] = img; // store immediately so we don't double-load
  img.onload = () => {
    loadedArr[index] = true;
    if (index === 0) onFirstFrame?.();
  };
  img.onerror = () => {
    loadedArr[index] = false; // leave null as fallback indicator
  };
}

export default function Hero() {
  const { language, t } = useLanguage();
  // ─── Desktop refs ────────────────────────────────────────────────────────
  const canvasRef          = useRef<HTMLCanvasElement>(null);
  const deskImagesRef      = useRef<(HTMLImageElement | null)[]>(
    new Array(DESKTOP_FRAME_COUNT).fill(null)
  );
  const deskLoadedRef      = useRef<boolean[]>(new Array(DESKTOP_FRAME_COUNT).fill(false));
  const deskCurrentRef     = useRef(0);   // float lerp-smoothed frame
  const deskTargetRef      = useRef(0);   // integer target from scroll
  const deskLastDrawnRef   = useRef(-1);  // last rendered integer frame
  const deskRafRef         = useRef<number | null>(null);
  const deskProgressRef    = useRef(0);   // raw scroll progress [0,1]

  // ─── Mobile refs ─────────────────────────────────────────────────────────
  const mobileCanvasRef    = useRef<HTMLCanvasElement>(null);
  const mobImagesRef       = useRef<(HTMLImageElement | null)[]>(
    new Array(MOBILE_FRAME_COUNT).fill(null)
  );
  const mobLoadedRef       = useRef<boolean[]>(new Array(MOBILE_FRAME_COUNT).fill(false));
  const mobCurrentRef      = useRef(0);
  const mobTargetRef       = useRef(0);
  const mobLastDrawnRef    = useRef(-1);
  const mobRafRef          = useRef<number | null>(null);
  const mobProgressRef     = useRef(0);

  // ─── UI state ────────────────────────────────────────────────────────────
  const [showPrompt,       setShowPrompt]       = useState(true);
  const [isPastHero,       setIsPastHero]       = useState(false);

  // Text overlay opacities [zone0, zone1, zone2]
  const [textOpacity,      setTextOpacity]      = useState<[number,number,number]>([1, 0, 0]);
  // Y offset for zone-2 parallax drift
  const [zone2Y,           setZone2Y]           = useState(20);

  // ─── Text progress update (shared between desktop & mobile scroll) ───────
  const updateTextState = useCallback((progress: number) => {
    const ops: [number, number, number] = [
      zoneOpacity(progress, TEXT_ZONES[0]),
      zoneOpacity(progress, TEXT_ZONES[1]),
      zoneOpacity(progress, TEXT_ZONES[2]),
    ];
    setTextOpacity(ops);

    // Zone 2 parallax
    const z2 = TEXT_ZONES[2];
    if (progress >= z2.start - FADE_HALF) {
      const p2 = Math.max(0, Math.min(1, (progress - z2.start) / (1 - z2.start)));
      setZone2Y(20 - p2 * 40);
    } else {
      setZone2Y(20);
    }
  }, []);

  // ─── DESKTOP ANIMATION EFFECT ─────────────────────────────────────────────
  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (isMobile) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    // ── Resize ──
    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
      redrawDesk();
    };
    window.addEventListener("resize", resize);
    resize();

    function redrawDesk() {
      const frameIdx = Math.round(deskCurrentRef.current);
      const img = deskImagesRef.current[frameIdx];
      if (img && deskLoadedRef.current[frameIdx]) {
        const progress = deskProgressRef.current;
        const cinematicScale = 1.0 + progress * 0.035;
        drawCover(ctx, img, canvas.width, canvas.height, cinematicScale);
      }
    }

    // ── RAF loop ──
    const rafLoop = () => {
      const target  = deskTargetRef.current;
      const current = deskCurrentRef.current;
      const diff    = target - current;

      let next = current;
      if (Math.abs(diff) > LERP_THRESHOLD) {
        next = current + diff * LERP_FACTOR;
        deskCurrentRef.current = next;
      } else {
        deskCurrentRef.current = target;
      }

      const frameIdx = Math.max(0, Math.min(DESKTOP_FRAME_COUNT - 1, Math.round(next)));

      if (frameIdx !== deskLastDrawnRef.current) {
        // Try exact frame first; fall back to nearest loaded frame
        if (deskImagesRef.current[frameIdx] && deskLoadedRef.current[frameIdx]) {
          const img = deskImagesRef.current[frameIdx]!;
          const scale = 1.0 + deskProgressRef.current * 0.035;
          drawCover(ctx, img, canvas.width, canvas.height, scale);
          deskLastDrawnRef.current = frameIdx;
        } else {
          for (let d = 1; d < 20; d++) {
            const fb = frameIdx - d;
            if (fb >= 0 && deskImagesRef.current[fb] && deskLoadedRef.current[fb]) {
              const img = deskImagesRef.current[fb]!;
              const scale = 1.0 + deskProgressRef.current * 0.035;
              drawCover(ctx, img, canvas.width, canvas.height, scale);
              deskLastDrawnRef.current = fb;
              break;
            }
          }
        }
      }

      deskRafRef.current = requestAnimationFrame(rafLoop);
    };

    // ── Load frames ──
    const loadFrame = (i: number) =>
      preloadFrame(
        DESKTOP_FRAME_PATH(i + 1),
        deskImagesRef.current,
        deskLoadedRef.current,
        i,
        () => redrawDesk() // draw poster when first frame loads
      );

    // Poster: frame 0 immediately
    loadFrame(0);
    // Priority batch: frames 1-4
    for (let i = 1; i < Math.min(5, DESKTOP_FRAME_COUNT); i++) loadFrame(i);
    const t1 = setTimeout(() => {
      for (let i = 5; i < Math.min(20, DESKTOP_FRAME_COUNT); i++) loadFrame(i);
    }, 600);
    const t2 = setTimeout(() => {
      for (let i = 20; i < DESKTOP_FRAME_COUNT; i++) loadFrame(i);
    }, 1800);

    if (!prefersReduced) {
      deskRafRef.current = requestAnimationFrame(rafLoop);
    }

    // ── Scroll handler ──
    const section = document.getElementById("hero")!;

    const onScroll = () => {
      const sectionTop    = section.offsetTop;
      const scrolled      = window.scrollY - sectionTop;
      const scrollRange   = DESKTOP_SCROLL_DISTANCE;
      const progress      = Math.max(0, Math.min(1, scrolled / scrollRange));
      deskProgressRef.current = progress;

      const pastHero = window.scrollY > section.offsetTop + section.offsetHeight;
      if (pastHero) {
        setIsPastHero(true);
        setShowPrompt(false);
        setTextOpacity([0, 0, 0]);
        return;
      }
      setIsPastHero(false);

      const targetFrame = Math.max(
        0,
        Math.min(DESKTOP_FRAME_COUNT - 1, progress * (DESKTOP_FRAME_COUNT - 1))
      );
      deskTargetRef.current = targetFrame;

      updateTextState(progress);

      if (scrolled > 60) setShowPrompt(false);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      clearTimeout(t1);
      clearTimeout(t2);
      if (deskRafRef.current !== null) cancelAnimationFrame(deskRafRef.current);
    };
  }, [updateTextState]);

  // ─── MOBILE ANIMATION EFFECT ──────────────────────────────────────────────
  useEffect(() => {
    // Disabled on mobile to maximize page speed & scrolling performance
    return;
  }, []);

  // ─── Overlay style helpers ─────────────────────────────────────────────────
  // Uses CSS transform + opacity — GPU-friendly, no layout thrashing.
  const overlayStyle = (idx: number): React.CSSProperties => {
    const op = textOpacity[idx];
    const visible = op > 0.005;
    return {
      opacity:    op,
      visibility: visible ? "visible" : "hidden",
      // Subtle vertical drift: zones slide slightly as they enter/exit
      transform:  idx === 2
        ? `translateY(calc(-50% + ${zone2Y}px))`
        : `translateY(calc(-50% + ${visible ? 0 : (idx === 0 ? -10 : 10)}px))`,
      transition: "none", // we drive animation ourselves via scroll
      willChange: "opacity, transform",
    };
  };

  return (
    <>
      {/* ═══════════════════════════════════════════════════════════════════
          DESKTOP HERO SECTION  (hidden on mobile via CSS)
      ═══════════════════════════════════════════════════════════════════ */}
      <section
        id="hero"
        className="hero-section desktop-hero"
        style={{ height: `calc(${DESKTOP_SCROLL_DISTANCE}px + 100vh)` }}
      >
        {/* Loading skeleton — visible while frames load */}
        <div className="hero-skeleton" />
        <canvas ref={canvasRef} id="hero-canvas" />
        <div
          className="canvas-overlay"
          style={{ display: isPastHero ? "none" : "block" }}
        />
        <div className="hero-content" style={{ display: isPastHero ? 'none' : undefined }}>
          {/* Zone 0 – left aligned: "Welcome to Precision Dentistry" */}
          <div
            className="text-overlay overlay-1"
            id="overlay-1"
            style={overlayStyle(0)}
          >
            <h1>{t("hero_overlay0_title")}</h1>
            <p>{t("hero_overlay0_subtitle")}</p>
          </div>

          {/* Zone 1 – right aligned: "Excellence in Every Smile" */}
          <div
            className="text-overlay overlay-2"
            id="overlay-2"
            style={overlayStyle(1)}
          >
            <h2>
              {language === "en" ? (
                <>
                  Excellence in{" "}
                  <span style={{ color: "var(--accent-teal)" }}>Every Smile</span>
                </>
              ) : (
                t("hero_overlay1_title")
              )}
            </h2>
            <p>{t("hero_overlay1_subtitle")}</p>
          </div>

          {/* Zone 2 – centre: "State-of-the-Art Facilities" + CTA */}
          <div
            className="text-overlay overlay-3"
            id="overlay-3"
            style={overlayStyle(2)}
          >
            <h2
              style={{
                fontSize: "clamp(32px,5vw,64px)",
                lineHeight: 1.1,
                marginBottom: 30,
              }}
            >
              {t("hero_overlay2_title")}
            </h2>
            <div className="fancy-button-outer animate-ready">
              <a href="#contact" className="fancy-button">
                <span>{t("hero_cta")}</span>
                <span>→</span>
              </a>
            </div>
          </div>
        </div>

        {showPrompt && (
          <div className="scroll-prompt">
            <span>{t("hero_scroll")}</span>
            <span style={{ fontSize: "1.2rem" }}>↓</span>
          </div>
        )}
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          MOBILE HERO SECTION  (hidden on desktop via CSS)
          Premium, high-performance static responsive hero
      ═══════════════════════════════════════════════════════════════════ */}
      <section
        id="mobile-hero-sequence"
        className="mobile-hero-section"
        aria-label="Hero Section"
      >
        {/* Static Background Image with luxurious cinematic overlay */}
        <div className="mobile-hero-bg">
          <img
            src="/images/interior-opt.webp"
            alt="V Smile Dental Clinic Interior"
            className="mobile-hero-bg-img"
            loading="eager"
          />
          <div className="mobile-hero-overlay" aria-hidden="true" />
        </div>

        {/* Hero text content */}
        <div className="mobile-hero-content">
          <p className="mobile-hero-eyebrow">{t("hero_overlay0_subtitle")}</p>
          <h1 className="mobile-hero-title">
            {t("hero_overlay2_title")}
          </h1>
          <a href="#contact" className="mobile-hero-cta fancy-button">
            <span>{t("hero_cta")}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Scroll cue */}
        {showPrompt && (
          <div className="mobile-scroll-prompt" aria-hidden="true">
            <span>{t("hero_scroll")}</span>
            <span>↓</span>
          </div>
        )}
      </section>
    </>
  );
}
