"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Progressive enhancement: all content is visible without motion support. */
export function MotionObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const targets = new Set<HTMLElement>();
    const add = (selector: string, kind: string, stagger = false) => {
      document.querySelectorAll<HTMLElement>(selector).forEach((element, index) => {
        if (targets.has(element)) return;
        targets.add(element);
        element.dataset.reveal = kind;
        element.style.setProperty("--reveal-delay", stagger ? (index % 3) * 100 + "ms" : "0ms");
      });
    };
    add("main section:not(#home) h2, footer h2, main > h1", "heading");
    add("#about-heading > span, #contact-heading > span", "heading", true);
    add("[data-project-media]", "image", true);
    add("#about [data-about-biography] p, #about [data-about-manifesto] > div > p", "rise", true);
    add("#experience [data-experience-timeline] article", "rise", true);
    add("#skills article, #toolkit li, #services article, #education article, #process li, #testimonials figure", "rise", true);
    add("#process .rounded-full", "shape");
    add("#contact form, #contact ul, #contact a[href^='mailto:']", "rise");
    add("#about [aria-hidden='true'], #contact [aria-hidden='true']:not(div)", "shape", true);
    add("main section:not(#home) > div > p, main section:not(#home) h2 + p", "rise");
    add("[data-reveal]", "rise");

    const timeline = document.querySelector<HTMLElement>("[data-experience-timeline]");
    const markers = timeline ? Array.from(timeline.querySelectorAll<HTMLElement>(":scope > li > span")) : [];
    let frame = 0;
    const updateTimeline = () => {
      frame = 0;
      if (!timeline) return;
      const rect = timeline.getBoundingClientRect();
      const progress = media.matches ? 1 : Math.max(0, Math.min(1, (window.innerHeight * .72 - rect.top) / Math.max(1, rect.height)));
      timeline.style.setProperty("--timeline-progress", String(progress));
      markers.forEach(marker => {
        marker.dataset.motionReached = String(media.matches || marker.getBoundingClientRect().top <= window.innerHeight * .72);
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(updateTimeline); };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    updateTimeline();

    const reveal = (element: HTMLElement) => {
      element.dataset.revealState = "visible";
      observer?.unobserve(element);
    };
    const observer = !media.matches && "IntersectionObserver" in window ? new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) reveal(entry.target as HTMLElement); });
    }, { rootMargin: "0px 0px -4% 0px", threshold: 0 }) : null;
    const revealAnchor = () => {
      let anchor: HTMLElement | null = null;
      try { anchor = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { /* malformed hash */ }
      if (anchor) targets.forEach(element => {
        if (anchor === element || anchor.contains(element) || element.contains(anchor)) reveal(element);
      });
    };
    targets.forEach(element => {
      const rect = element.getBoundingClientRect();
      if (!observer || rect.top < window.innerHeight * .96 || rect.bottom <= 0) reveal(element);
      else { element.dataset.revealState = "pending"; observer.observe(element); }
    });
    revealAnchor();
    const focus = (event: FocusEvent) => {
      const target = event.target;
      if (target instanceof Element) targets.forEach(element => { if (element.contains(target)) reveal(element); });
    };
    const preference = () => { if (media.matches) targets.forEach(reveal); schedule(); };
    const beforePrint = () => targets.forEach(reveal);
    document.addEventListener("focusin", focus);
    window.addEventListener("hashchange", revealAnchor);
    window.addEventListener("beforeprint", beforePrint);
    media.addEventListener("change", preference);
    // A brief non-blocking brand accent on client-side page changes.
    document.documentElement.dataset.routeMotion = "ready";
    return () => {
      observer?.disconnect();
      document.removeEventListener("focusin", focus);
      window.removeEventListener("hashchange", revealAnchor);
      window.removeEventListener("beforeprint", beforePrint);
      media.removeEventListener("change", preference);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
      targets.forEach(element => { element.dataset.revealState = "visible"; });
      delete document.documentElement.dataset.routeMotion;
    };
  }, [pathname]);

  return null;
}
