import Link from "next/link";
import { aboutContent } from "@/content/about";

/** A compact introduction; the full biography remains on the About page. */
export function AboutPreview() {
  return (
    <section aria-labelledby="about-preview-heading" className="bg-brand-lilac px-6 py-20 text-brand-purple sm:px-12 sm:py-28">
      <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center lg:gap-20">
        <div className="relative flex min-h-[18rem] flex-col justify-between overflow-hidden bg-brand-purple p-7 text-brand-paper sm:min-h-[23rem] sm:p-10">
          <span className="text-xs uppercase tracking-[.14em]">The person behind the work</span>
          <p className="portfolio-serif text-[clamp(3rem,6vw,6rem)] leading-[.9] tracking-[-.06em]">
            Thoughtful<br /><em>by design.</em>
          </p>
          <span className="self-end text-sm">Hephie Creatives · Lagos</span>
        </div>
        <div className="max-w-[42rem]">
          <p className="text-xs font-medium uppercase tracking-[.14em]">{aboutContent.eyebrow}</p>
          <h2 id="about-preview-heading" className="portfolio-serif mt-5 text-[clamp(2.8rem,5vw,5.2rem)] leading-[.98] tracking-[-.05em]">
            A designer who listens <em>before she creates.</em>
          </h2>
          <p className="mt-7 max-w-[58ch] text-base leading-relaxed sm:text-lg">{aboutContent.intro}</p>
          <p className="mt-4 max-w-[58ch] text-sm leading-relaxed opacity-85 sm:text-base">{aboutContent.body[1]}</p>
          <Link href="/about" className="mt-8 inline-flex min-h-11 items-center gap-3 border-b border-brand-purple pb-2 text-sm font-medium transition-opacity hover:opacity-65">
            Meet the designer <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
