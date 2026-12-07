"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { Dictionary } from "@/data/content.vi";

export default function HobbyGallery({ photos, labels }: { photos: string[]; labels: Dictionary["hobbies"] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState(0);

  function move(step: number) {
    setActive((index) => (index + step + photos.length) % photos.length);
  }

  return (
    <>
      <div className="hobby-photo-grid">
        {photos.map((src, index) => (
          <button className="hobby-photo" key={src} aria-label={`${labels.openLabel} ${index + 1}`} onClick={(event) => {
            opener.current = event.currentTarget;
            event.currentTarget.focus();
            setActive(index);
            dialog.current?.showModal();
          }}>
            <Image src={src} alt={`${labels.photoLabel} ${index + 1}`} width={600} height={750} sizes="(max-width: 600px) 90vw, (max-width: 1023px) 44vw, 30vw" loading={index === 0 ? "eager" : "lazy"} unoptimized />
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="hobby-photo-dialog" aria-label={labels.photoLabel} onClose={() => opener.current?.focus()} onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }} onKeyDown={(event) => {
        if (photos.length > 1 && ["ArrowRight", "ArrowLeft"].includes(event.key)) {
          event.preventDefault();
          move(event.key === "ArrowRight" ? 1 : -1);
        }
      }}>
        <button autoFocus className="photo-close" aria-label={labels.closeLabel} onClick={() => dialog.current?.close()}>
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m6 6 12 12M6 18 18 6" /></svg>
        </button>
        <div className="photo-viewer-image"><Image src={photos[active]} alt={`${labels.photoLabel} ${active + 1}`} fill sizes="90vw" unoptimized /></div>
        {photos.length > 1 && <>
          <button className="photo-previous" aria-label={labels.previousLabel} onClick={() => move(-1)}><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m15 5-7 7 7 7" /></svg></button>
          <button className="photo-next" aria-label={labels.nextLabel} onClick={() => move(1)}><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m9 5 7 7-7 7" /></svg></button>
          <p className="photo-counter" aria-live="polite">{active + 1} / {photos.length}</p>
        </>}
      </dialog>
    </>
  );
}
