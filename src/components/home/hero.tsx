import Link from "next/link";
import { InteractiveDotField } from "@/components/motion/interactive-dot-field";

/** Full-height typographic hero with a soft brand-colour glow. */
export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading"
      className="hero-paper relative isolate flex min-h-[calc(100svh-5.5rem)] items-center justify-center overflow-hidden bg-brand-cream px-5 pb-24 pt-16 text-brand-burgundy sm:min-h-[calc(100svh-6rem)] sm:px-12">
      <div aria-hidden="true" data-hero-glow
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[55%]"
        style={{ background: "radial-gradient(ellipse 40% 100% at 50% 105%, rgba(103,54,152,.85) 0%, rgba(170,122,217,.65) 30%, rgba(170,122,217,.22) 62%, transparent 100%)" }} />
      <InteractiveDotField />
      <div className="relative z-10 w-full max-w-[62rem] px-3 py-10 text-center sm:px-12 sm:py-16">
        <span aria-hidden="true" className="absolute left-0 top-0 text-xl sm:text-2xl">✦</span>
        <span aria-hidden="true" className="absolute right-0 top-0 text-xl sm:text-2xl">+</span>
        <span aria-hidden="true" className="absolute bottom-0 left-0 text-xl sm:text-2xl">✣</span>
        <span aria-hidden="true" className="absolute bottom-0 right-0 text-xl sm:text-2xl">⁙</span>
        <h1 id="hero-heading" className="motion-hero-heading portfolio-serif hero-headline text-[clamp(2.8rem,7.5vw,8.2rem)] leading-[0.96] tracking-[-0.045em]">
          <span className="block">hi, I&apos;m <em>Hephzibah</em></span>
          <span className="block">Brand Identity</span>
          <span className="block"><em>Designer</em>.</span>
        </h1>
      </div>
      <Link href="/#selected-work" className="absolute z-10 bottom-3 left-1/2 flex min-h-11 -translate-x-1/2 items-center whitespace-nowrap text-xs font-medium uppercase tracking-wide text-brand-cream sm:bottom-5">
        (Scroll down &amp; explore)
      </Link>
    </section>
  );
}
