import type { Metadata } from "next";
import Link from "next/link";
import { ShowcaseTile } from "@/components/portfolio/showcase-tile";
import { showcaseEntries } from "@/content/showcase";

export const metadata: Metadata = {
  title: "Projects",
  description: "Hephie Creatives' commissioned logo work and an expanding gallery of visual design explorations.",
  robots: { index: false, follow: false },
};

/** Image-led gallery; preview visuals are replaced through one central content file. */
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
          A growing collection of logo commissions and visual explorations. The gallery is
          complete; the marked presentation previews will be replaced by original client
          artwork as it becomes available.
        </p>
        <Link href="/#selected-work"
          className="mt-8 inline-flex min-h-11 items-center gap-3 rounded-full bg-brand-burgundy px-5 py-2 text-sm font-medium text-brand-cream transition-opacity hover:opacity-80">
          <span aria-hidden="true">←</span> Featured selection
        </Link>
      </div>
      <div className="mx-auto grid w-full max-w-[1680px] min-w-0 gap-x-8 gap-y-16 px-6 sm:gap-x-10 sm:gap-y-20 sm:px-10 md:grid-cols-2 lg:gap-x-14 lg:gap-y-24 lg:px-16 xl:gap-y-28 xl:px-24">
        {showcaseEntries.map((project, index) => (
          <ShowcaseTile key={project.slug} project={project} index={index + 1} placement="gallery" />
        ))}
      </div>
    </section>
  );
}
