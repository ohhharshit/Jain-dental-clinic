"use client";
import { useEffect, useRef, useState } from "react";
import { FaUserCheck, FaClock, FaTooth, FaStar } from "react-icons/fa6";

import { useLanguage } from "@/context/LanguageContext";

const STATS = [
  { icon: FaUserCheck, value: 5000, suffix: "+", labelKey: "stats_patients", color: "var(--accent-teal)" },
  { icon: FaClock, value: 15, suffix: "+", labelKey: "stats_years", color: "var(--accent-teal)" },
  { icon: FaTooth, value: 10, suffix: "+", labelKey: "stats_treatments", color: "var(--accent-teal)" },
  { icon: FaStar, value: 4.9, suffix: "", labelKey: "stats_rating", color: "#f59e0b", decimals: 1 },
];

function useCountUp(end: number, duration = 2000, start = false, decimals = 0) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out quad
      const eased = 1 - (1 - progress) * (1 - progress);
      const current = eased * end;
      setCount(decimals > 0 ? parseFloat(current.toFixed(decimals)) : Math.floor(current));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      }
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [start, end, duration, decimals]);

  return count;
}

function StatItem({
  icon: Icon,
  value,
  suffix,
  labelKey,
  color,
  started,
  decimals = 0,
}: (typeof STATS)[0] & { started: boolean; decimals?: number }) {
  const { t } = useLanguage();
  const count = useCountUp(value, 2000, started, decimals);

  return (
    <div className="stats-item">
      <div className="stats-icon-wrap" style={{ borderColor: color }}>
        <Icon size={24} color={color} />
      </div>
      <span className="stats-number" style={{ color }}>
        {decimals > 0 ? count.toFixed(decimals) : count}
        {suffix}
      </span>
      <span className="stats-label">{t(labelKey)}</span>
    </div>
  );
}

export default function StatsCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats-section" ref={ref}>
      <div className="container">
        <div className="stats-grid">
          {STATS.map((stat) => (
            <StatItem key={stat.labelKey} {...stat} started={started} decimals={stat.decimals ?? 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
