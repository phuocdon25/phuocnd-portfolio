"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { Locale } from "@/i18n/config";

export default function BannerCarousel({ images, locale }: { images: string[]; locale: Locale }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const vi = locale === "vi";

  useEffect(() => {
    if (images.length <= 1 || paused || hovered) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let id: ReturnType<typeof setInterval> | undefined;
    function syncRotation() {
      clearInterval(id);
      if (!media.matches) {
        id = setInterval(() => {
          if (!document.hidden) setIndex((i) => (i + 1) % images.length);
        }, 5000);
      }
    }
    syncRotation();
    media.addEventListener("change", syncRotation);
    return () => {
      clearInterval(id);
      media.removeEventListener("change", syncRotation);
    };
  }, [images.length, paused, hovered]);

  if (!images.length) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={vi ? "Góc hình ảnh" : "Illustrations"}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={(event) => {
        if (!(event.target instanceof Element) || !event.target.closest("[data-rotation-control]")) setPaused(true);
      }}
    >
      <div className="hero-illustration relative aspect-[16/11] w-full overflow-hidden rounded-3xl border border-border bg-card">
        {images.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={vi ? `Minh hoạ ${i + 1}` : `Illustration ${i + 1}`}
            aria-hidden={i !== index}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            priority={i === 0}
            className={`object-contain p-4 transition-opacity duration-700 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      {/* chấm chỉ số */}
      <div className="mt-3 flex items-center justify-center gap-1">
        {images.length > 1 && (
          <button
            data-rotation-control
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? (vi ? "Phát trình chiếu" : "Play slideshow") : (vi ? "Dừng trình chiếu" : "Pause slideshow")}
            className="flex h-11 w-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-primary/10 hover:text-primary motion-reduce:hidden"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
              {paused ? <path d="m8 5 11 7-11 7V5Z" /> : <path d="M6 5h4v14H6zm8 0h4v14h-4z" />}
            </svg>
          </button>
        )}
        {images.map((_, i) => (
          <button
            key={i}
            aria-label={`${vi ? "Ảnh" : "Image"} ${i + 1}`}
            aria-pressed={i === index}
            onClick={() => { setIndex(i); setPaused(true); }}
            className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-primary/5"
          >
            <span className={`h-2 rounded-full transition-colors ${i === index ? "w-6 bg-primary" : "w-2 bg-muted/40"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
