import type { Metadata } from "next";
import Link from "next/link";
import { About } from "@/components/home/about";
import { InteriorHeading } from "@/components/layout/interior-heading";
import { aboutContent } from "@/content/about";
import { mentorshipContent } from "@/content/supporting";

export const metadata: Metadata = {
  title: "About Hephzibah",
  description: "Get to know Hephzibah Uzorndu, the creative approach and values behind Hephie Creatives.",
};

export default function AboutPage() {
  return (
    <>
      <InteriorHeading eyebrow="About the designer" title="More than a name." description="A closer look at the person, perspective and purpose behind Hephie Creatives." />
      <About />
      <section aria-labelledby="principles-heading" className="bg-brand-lilac px-6 py-24 text-brand-purple sm:px-12 sm:py-32">
        <div className="mx-auto grid max-w-[1200px] gap-14 lg:grid-cols-[.8fr_1.2fr]">
          <h2 id="principles-heading" className="portfolio-serif text-[clamp(3rem,6vw,6rem)] leading-[.96]">What guides <em>my work.</em></h2>
          <ol>
            {aboutContent.principles.map((principle) => (
              <li key={principle.index} className="grid grid-cols-[2rem_1fr] gap-5 border-t border-brand-purple/20 py-8">
                <span className="text-xs">{principle.index}</span>
                <div>
                  <h3 className="portfolio-serif text-3xl sm:text-4xl">{principle.heading}</h3>
                  <p className="mt-3 max-w-[48ch] text-base leading-relaxed">{principle.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-brand-cream px-6 py-20 text-brand-purple sm:px-12">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide">(Sharing the craft)</p>
            <h2 className="portfolio-serif mt-5 text-[clamp(2.8rem,5vw,5rem)]">{mentorshipContent.heading}</h2>
            <p className="mt-4 max-w-[56ch] leading-relaxed">{mentorshipContent.statement}</p>
          </div>
          <Link href="/contact" className="inline-flex min-h-12 items-center rounded-full bg-brand-purple px-6 py-3 text-sm text-brand-paper">Get in touch ↗</Link>
        </div>
      </section>
    </>
  );
}