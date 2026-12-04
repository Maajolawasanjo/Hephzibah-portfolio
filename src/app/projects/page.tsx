import type { Metadata } from "next";
import Link from "next/link";
import { ShowcaseTile, getArtworkRatio } from "@/components/portfolio/showcase-tile";
import type { ShowcaseEntry } from "@/content/showcase";
import { showcaseEntries } from "@/content/showcase";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore original brand identity, social media designs and event flyers by Hephie Creatives.",
  robots: { index: false, follow: false },
};

/** Balance unequal-width columns using predicted image heights, not item counts.
 * Preserve every image and its natural proportions.
 */
function balanceColumns(projects: readonly ShowcaseEntry[], widths: number[]) {
  const columns = widths.map(() => [] as { project: ShowcaseEntry; index: number; ratio: number }[]);
  const heights = widths.map(() => 0);
  const items = projects.map((project, index) => ({ project, index, ratio: getArtworkRatio(project) }))
    .sort((a, b) => b.ratio - a.ratio);
  for (const item of items) {
    const next = heights.map((height, column) => height + item.ratio * widths[column] + 0.045);
    const column = next.indexOf(Math.min(...next));
    columns[column].push(item);
    heights[column] = next[column];
  }
  return columns.map(column => column.sort((a, b) => a.index - b.index));
}

export default function ProjectsPage() {
  return (
    <section aria-labelledby="projects-gallery-heading" className="bg-brand-cream pb-24 text-brand-burgundy sm:pb-32">
      <div className="mx-auto w-full max-w-[1680px] px-6 pb-12 pt-20 sm:px-12 sm:pb-20 sm:pt-28 lg:px-[clamp(3rem,6.8vw,8rem)]">
        <p className="text-xs font-medium uppercase tracking-[0.1em]">(Hephie Creatives / The archive)</p>
        <h1 id="projects-gallery-heading"
          className="portfolio-serif mt-8 max-w-[13ch] text-[clamp(4.5rem,9vw,10rem)] italic leading-[0.82] tracking-[-0.075em]">
          project<br />gallery.
        </h1>
        <p className="mt-10 max-w-[53ch] text-base leading-relaxed sm:mt-14 sm:text-lg">
          A collection of brand identities, social media campaigns and event designs by Hephie Creatives.
        </p>
        <Link href="/#selected-work"
          className="mt-8 inline-flex min-h-11 items-center gap-3 rounded-full bg-brand-burgundy px-5 py-2 text-sm font-medium text-brand-cream transition-opacity hover:opacity-80">
          <span aria-hidden="true">←</span> Featured selection
        </Link>
      </div>
      <div className="mx-auto max-w-[1680px] px-6 sm:px-10 lg:px-16 xl:px-24">
        <nav aria-label="Project categories" className="flex flex-wrap gap-3 pb-12">
          {Array.from(new Set(showcaseEntries.map(project => project.category))).map(category => (
            <a key={category} href={"#" + category.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="rounded-full border border-brand-burgundy/30 px-5 py-3 text-sm hover:bg-brand-burgundy hover:text-brand-cream">{category}</a>
          ))}
        </nav>
        {Array.from(new Set(showcaseEntries.map(project => project.category))).map(category => {
          const projects = showcaseEntries.filter(project => project.category === category);
          const widths = projects.length === 2 ? [1.08, 0.92] : [1.14, 0.9, 1.05, 0.91];
          const columns = balanceColumns(projects, widths);
          return (
            <section key={category} id={category.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="scroll-mt-32 pb-20">
              <h2 className="portfolio-serif mb-8 text-[clamp(2.5rem,5vw,5rem)] italic leading-none">{category}</h2>
              <div data-gallery-grid className={`project-masonry grid items-start gap-3 sm:gap-4 ${projects.length === 2 ? "project-masonry-pair" : ""}`}>
                {columns.map((items, column) => (
                  <div key={column} className="project-masonry-column flex min-w-0 flex-col gap-3 sm:gap-4">
                    {items.map(({ project, index }) => (
                      <ShowcaseTile key={project.slug} project={project} index={index + 1} placement="gallery" />
                    ))}
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
