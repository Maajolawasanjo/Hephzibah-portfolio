import Link from "next/link";
import { Hero } from "@/components/home/hero";
import { SelectedWork } from "@/components/home/selected-work";

/**
 * Home is an editorial introduction, not the complete portfolio.
 * Every category has its own dedicated page with fuller content.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <div aria-hidden="true" className="h-12 border-t border-brand-burgundy/15 sm:h-16 lg:h-24" />
      <SelectedWork />
      <section aria-labelledby="discover-heading" className="bg-brand-cream px-6 py-24 text-brand-burgundy sm:px-12 sm:py-32">
        <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-24">
          <div>
            <p className="text-xs font-medium uppercase tracking-[.13em]">(Beyond the work)</p>
            <h2 id="discover-heading" className="portfolio-serif mt-7 text-[clamp(3.8rem,7vw,7.2rem)] leading-[.94] tracking-[-.055em]">
              More to <em>explore.</em>
            </h2>
          </div>
          <div className="flex flex-col justify-center gap-8">
            <p className="max-w-[46ch] text-lg leading-relaxed">
              A little introduction, a selection of work, and a place to begin. Discover the story, experience and ideas behind the designs in their own spaces.
            </p>
            <nav aria-label="Explore the portfolio" className="flex flex-col border-t border-brand-burgundy/20">
              {[
                { href: "/about", label: "Meet the designer" },
                { href: "/expertise", label: "Explore the expertise" },
                { href: "/experience", label: "Discover the experience" },
                { href: "/contact", label: "Start a conversation" },
              ].map((item) => (
                <Link key={item.href} href={item.href}
                  className="group flex min-h-16 items-center justify-between gap-5 border-b border-brand-burgundy/20 py-4 text-base font-medium transition-opacity hover:opacity-65">
                  <span>{item.label}</span><span aria-hidden="true" className="text-xl transition-transform group-hover:translate-x-1">↗</span>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </section>
    </>
  );
}