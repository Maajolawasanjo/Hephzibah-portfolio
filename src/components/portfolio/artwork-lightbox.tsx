"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, type ReactNode } from "react";
import type { ShowcaseEntry } from "@/content/showcase";

export function ArtworkLightbox({ project, artwork, children }: {
  project: ShowcaseEntry;
  artwork?: StaticImageData;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = () => dialog.current?.close();
  return (
    <>
      <button ref={trigger} type="button" aria-label={"Enlarge " + project.title} aria-haspopup="dialog"
        className="block w-full cursor-zoom-in text-left rounded-[14px] focus-visible:outline-offset-4"
        onClick={() => dialog.current?.showModal()}>
        {children}
      </button>
      <dialog ref={dialog} aria-label={project.title + " — enlarged artwork"} className="artwork-lightbox"
        onClose={() => trigger.current?.focus({ preventScroll: true })}
        onClick={event => { if (event.target === event.currentTarget) close(); }}>
        <button type="button" autoFocus aria-label="Close enlarged artwork" onClick={close}
          className="artwork-lightbox-close">×</button>
        <figure className="artwork-lightbox-content">
          <Image src={artwork ?? project.image} {...(artwork ? {} : {width:800,height:1000})}
            alt={project.imageAlt} unoptimized className="artwork-lightbox-image" />
          <figcaption className="mt-3 text-center text-sm text-brand-cream">{project.title} · {project.category}</figcaption>
        </figure>
      </dialog>
    </>
  );
}
