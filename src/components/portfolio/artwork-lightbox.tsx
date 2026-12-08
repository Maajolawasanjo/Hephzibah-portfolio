"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { showcaseEntries, type ShowcaseEntry } from "@/content/showcase";

export function ArtworkLightbox({ project, artwork, children, collection }: {
  project: ShowcaseEntry;
  artwork?: StaticImageData;
  children: ReactNode;
  collection?: readonly ShowcaseEntry[];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const entries = collection ?? showcaseEntries;
  const initial = Math.max(0, entries.findIndex(item => item.slug === project.slug));
  const [index, setIndex] = useState(initial);
  const [direction, setDirection] = useState(0);
  const [outgoing, setOutgoing] = useState<number | null>(null);
  const previous = outgoing === null ? null : entries[outgoing];
  const current = entries[index] ?? project;
  const total = entries.length;
  const move = (step: number) => {
    setOutgoing(index);
    setDirection(step);
    setIndex((index + step + total) % total);
  };
  const close = () => dialog.current?.close();
  return (
    <>
      <button ref={trigger} type="button" aria-label={"Enlarge " + project.title} aria-haspopup="dialog"
        className="block w-full cursor-zoom-in text-left rounded-[14px] focus-visible:outline-offset-4"
        onClick={() => { setIndex(initial); setDirection(0); setOutgoing(null); dialog.current?.showModal(); }}>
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
        {previous && (
          <figure key={"out-" + previous.slug} aria-hidden="true" data-direction={direction} className="artwork-lightbox-content artwork-lightbox-outgoing">
            <Image src={previous.image} width={800} height={1000} alt="" unoptimized className="artwork-lightbox-image" />
          </figure>
        )}
        <figure key={current.slug} data-direction={direction} className="artwork-lightbox-content artwork-lightbox-incoming" onAnimationEnd={() => setOutgoing(null)}>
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
