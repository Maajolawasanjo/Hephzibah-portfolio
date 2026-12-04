"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { showcaseEntries, type ShowcaseEntry } from "@/content/showcase";

export function ArtworkLightbox({ project, artwork, children }: {
  project: ShowcaseEntry;
  artwork?: StaticImageData;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const initial = Math.max(0, showcaseEntries.findIndex(item => item.slug === project.slug));
  const [index, setIndex] = useState(initial);
  const [direction, setDirection] = useState(0);
  const current = showcaseEntries[index] ?? project;
  const total = showcaseEntries.length;
  const move = (step: number) => {
    setDirection(step);
    setIndex(value => (value + step + total) % total);
  };
  const close = () => dialog.current?.close();
  return (
    <>
      <button ref={trigger} type="button" aria-label={"Enlarge " + project.title} aria-haspopup="dialog"
        className="block w-full cursor-zoom-in text-left rounded-[14px] focus-visible:outline-offset-4"
        onClick={() => { setIndex(initial); setDirection(0); dialog.current?.showModal(); }}>
        {children}
      </button>
      <dialog ref={dialog} aria-label={current.title + " — enlarged artwork"} className="artwork-lightbox"
        onClose={() => trigger.current?.focus({ preventScroll: true })}
        onKeyDown={event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
        onClick={event => { if (event.target === event.currentTarget) close(); }}>
        <button type="button" autoFocus aria-label="Close enlarged artwork" onClick={close}
          className="artwork-lightbox-close">×</button>
        <button type="button" className="artwork-lightbox-nav artwork-lightbox-prev" aria-label="Previous image" onClick={() => move(-1)}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m15 5-7 7 7 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        <figure key={current.slug} data-direction={direction} className="artwork-lightbox-content">
          <Image src={current.slug === project.slug && artwork ? artwork : current.image}
            width={current.slug === project.slug && artwork ? artwork.width : 800}
            height={current.slug === project.slug && artwork ? artwork.height : 1000}
            alt={current.imageAlt} unoptimized className="artwork-lightbox-image" />
          <figcaption aria-live="polite" className="mt-3 text-center text-sm text-brand-cream">{current.title} · {current.category}<span className="block mt-1 opacity-70 tabular-nums">{index + 1} / {total}</span></figcaption>
        </figure>
        <button type="button" className="artwork-lightbox-nav artwork-lightbox-next" aria-label="Next image" onClick={() => move(1)}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m9 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      </dialog>
    </>
  );
}
