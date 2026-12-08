"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export function ScrollControls() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const distance = Math.max(0, root.scrollHeight - root.clientHeight);
      const position = Math.max(0, window.scrollY);
      const progress = distance > 0 ? Math.min(1, position / distance) : 0;
      if (bar.current) bar.current.style.transform = "scaleX(" + progress + ")";
      setShowTop(position > 400);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    update();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  function backToTop() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
    document.querySelector<HTMLAnchorElement>("header a[href='/']")?.focus({ preventScroll: true });
  }

  return (
    <>
      <div aria-hidden="true" data-scroll-progress className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] overflow-hidden bg-brand-burgundy/10">
        <div ref={bar} className="h-full w-full origin-left bg-brand-lavender" style={{ transform: "scaleX(0)" }} />
      </div>
      {showTop && (
        <button type="button" onClick={backToTop} aria-label="Back to top" title="Back to top"
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-[60] flex h-12 w-12 items-center justify-center rounded-full border border-brand-lavender/40 bg-[var(--brand-elevated)] text-brand-paper shadow-[0_3px_16px_rgba(0,0,0,.35)] transition-colors hover:bg-brand-lavender hover:text-[var(--brand-night)] hover:border-brand-lavender focus-visible:outline-brand-lavender focus-visible:outline-offset-4 sm:bottom-8 sm:right-8 sm:h-14 sm:w-14">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V4M5 11l7-7 7 7" /></svg>
        </button>
      )}
    </>
  );
}
