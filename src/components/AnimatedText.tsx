"use client";

import { useEffect, useRef, useState } from "react";

// Tiêu đề hiện ra TỪNG CHỮ một khi cuộn tới (stagger reveal),
// tái hiện hiệu ứng title của trang gốc (Framer Motion variants).
export default function AnimatedText({
  text,
  className = "",
  gradient = false,
  delay = 0,
  stagger = 55,
}: {
  text: string;
  className?: string;
  gradient?: boolean;
  delay?: number; // ms — trễ trước khi bắt đầu
  stagger?: number; // ms — khoảng cách giữa các chữ
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const words = text.split(" ");

  return (
    <span
      ref={ref}
      className={className}
    >
      {words.map((word, i) => (
        <span
          key={i}
          className={`animated-word inline-block${gradient ? " text-gradient" : ""}`}
          style={{
            opacity: visible ? 1 : 0,
            transform: visible
              ? "translateY(0) rotate(0deg)"
              : "translateY(0.5em) rotate(4deg)",
            transition:
              "opacity 0.5s ease, transform 0.55s cubic-bezier(0.22,1,0.36,1)",
            transitionDelay: `${delay + i * stagger}ms`,
          }}
        >
          {word}
        </span>
      )).flatMap((word, i) => i === 0 ? [word] : [" ", word])}
    </span>
  );
}
