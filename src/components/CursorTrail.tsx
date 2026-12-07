"use client";

import { useEffect, useRef } from "react";

const DOTS = 20; // số chấm tạo vệt (giống trang gốc)

export default function CursorTrail() {
  const dotsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Bỏ qua trên thiết bị cảm ứng hoặc khi người dùng tắt animation
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    // vị trí chuột + vị trí từng chấm
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pts = Array.from({ length: DOTS }, () => ({ ...mouse }));

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener("mousemove", onMove);

    let raf = 0;
    const tick = () => {
      // chấm đầu đuổi theo chuột, các chấm sau đuổi theo chấm trước → tạo đuôi
      let prev = mouse;
      pts.forEach((p, i) => {
        p.x += (prev.x - p.x) * 0.35;
        p.y += (prev.y - p.y) * 0.35;
        const el = dotsRef.current[i];
        if (el) {
          const scale = (DOTS - i) / DOTS; // nhỏ dần về cuối đuôi
          el.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%) scale(${scale})`;
        }
        prev = p;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* SVG gooey filter — gộp các chấm thành vệt lỏng */}
      <svg className="pointer-events-none fixed h-0 w-0" aria-hidden>
        <defs>
          <filter id="cursor-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[9999]"
        style={{ filter: "url(#cursor-goo)", mixBlendMode: "difference" }}
      >
        {Array.from({ length: DOTS }).map((_, i) => (
          <div
            key={i}
            ref={(el) => {
              dotsRef.current[i] = el;
            }}
            className="absolute left-0 top-0 h-4 w-4 rounded-full"
            style={{ backgroundColor: "var(--accent)", willChange: "transform" }}
          />
        ))}
      </div>
    </>
  );
}
