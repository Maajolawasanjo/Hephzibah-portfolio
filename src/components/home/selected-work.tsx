import Link from "next/link";
import { ShowcaseTile } from "@/components/portfolio/showcase-tile";
import { homepageShowcaseEntries } from "@/content/showcase";

/**
 * Open, image-led 46/54 editorial composition from the approved reference.
 * No decorative rules or inset microcards: five projects on the right and
 * one large sticky headline on the left.
 */
export function SelectedWork() {
  return (
    <section id="selected-work" aria-labelledby="selected-work-heading" className="bg-brand-purple text-brand-paper theme-inverse">
      <div className="mx-auto grid w-full max-w-[1680px] min-w-0 lg:grid-cols-[46%_54%]">
        <div className="min-w-0 lg:sticky lg:top-24 lg:flex lg:h-[calc(100svh-6rem)] lg:self-start lg:flex-col lg:justify-center">
          <div className="flex flex-col items-start px-6 pb-11 pt-20 sm:px-12 sm:pb-16 sm:pt-24 lg:px-[clamp(3rem,6.8vw,8rem)] lg:py-0">
            <span className="text-[0.69rem] font-medium uppercase tracking-[0.09em]">
              (A selection of visual work)
            </span>
            <h2 id="selected-work-heading"
              className="portfolio-serif mt-7 max-w-[9ch] text-[clamp(4.4rem,8.4vw,9.6rem)] italic leading-[0.78] tracking-[-0.085em] sm:mt-10 lg:mt-12">
              selected<br />projects
            </h2>
            <p className="mt-10 max-w-[26ch] text-xs font-medium uppercase leading-relaxed tracking-[0.04em] sm:mt-12">
              (Explore the work, one project at a time)
            </p>
            <Link href="/projects"
              className="mt-9 inline-flex min-h-12 items-center gap-4 rounded-full bg-brand-lilac px-6 py-3 text-sm font-medium text-brand-purple transition-opacity hover:opacity-80 motion-reduce:transition-none">
              All projects <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className="grid min-w-0 gap-6 px-6 sm:gap-8 sm:px-12 lg:pl-0 lg:pr-[clamp(2rem,5vw,6rem)]">
          {homepageShowcaseEntries.map((project, index) => (
            <ShowcaseTile key={project.slug} project={project} index={index + 1} placement="home" />
          ))}
        </div>
      </div>
    </section>
  );
}
