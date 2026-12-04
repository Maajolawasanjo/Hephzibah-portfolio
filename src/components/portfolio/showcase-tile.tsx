import Image from "next/image";
import Link from "next/link";
import type { ShowcaseEntry } from "@/content/showcase";

/**
 * Featured work follows the existing image-led homepage design.
 * The full gallery uses an open editorial composition: a separate heading,
 * generous image space, and a quiet authenticity note beneath each project.
 */
export function ShowcaseTile({ project, index, placement, galleryMediaClass }: {
  project: ShowcaseEntry;
  index: number;
  placement: "home" | "gallery";
  galleryMediaClass?: string;
}) {
  const isHome = placement === "home";
  const note = project.imageSource === "temporary-layout"
    ? "Temporary composition · Artwork to follow"
    : project.type === "verified-client"
      ? "Reference image · Original client artwork to follow"
      : "Visual reference · Not client work";

  const media = (
    <div className={[
      "group relative isolate w-full overflow-hidden bg-[#F5F0EC]",
      isHome
        ? "aspect-[1.35] min-h-[19rem] sm:aspect-[1.65] lg:aspect-[1.8]"
        : "rounded-[14px]",
      !isHome ? (galleryMediaClass ?? "aspect-square") : "",
    ].join(" ")}>
      <Image
        src={project.image}
        alt={project.imageAlt}
        fill
        unoptimized
        sizes={isHome ? "(max-width: 1023px) 100vw, 54vw" : "(max-width: 767px) 100vw, (max-width: 1279px) 45vw, 40vw"}
        className={`${isHome ? "object-contain" : "object-cover"} object-center transition-transform duration-500 ease-out group-hover:scale-[1.015] motion-reduce:transition-none`}
      />

      {isHome && (
        <>
          <div className="absolute inset-x-0 top-0 z-10 flex flex-wrap items-baseline gap-x-4 gap-y-1 bg-brand-cream/95 px-5 py-4 text-brand-burgundy sm:px-7 sm:py-5">
            <span className="portfolio-serif shrink-0 text-[clamp(1.6rem,2.6vw,2.8rem)] leading-none">
              ({String(index).padStart(2, "0")})
            </span>
            <h3 className="portfolio-serif min-w-0 text-[clamp(1.8rem,3.1vw,3.7rem)] leading-[0.95] tracking-[-0.045em]">
              {project.title}
            </h3>
            <span className="min-w-0 text-[0.67rem] font-medium uppercase leading-relaxed tracking-[0.08em] opacity-75">
              {project.category}
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-end justify-between gap-3 p-5 sm:p-7">
            <span className="inline-flex min-h-11 items-center gap-3 rounded-full bg-brand-cream/95 px-5 py-2 text-sm font-medium text-brand-burgundy transition-colors duration-200 group-hover:bg-brand-burgundy group-hover:text-brand-cream motion-reduce:transition-none">
              See gallery entry <span aria-hidden="true">↗</span>
            </span>
            <span className="max-w-[17rem] bg-brand-cream/95 px-3 py-2 text-[0.68rem] font-medium leading-snug text-brand-burgundy sm:text-xs">
              {note}
            </span>
          </div>
        </>
      )}
    </div>
  );

  return (
    <article
      id={project.slug}
      data-showcase-type={project.type}
      className="min-w-0 scroll-mt-28"
    >
      {isHome ? (
        <Link
          href={"/projects#" + project.slug}
          aria-label={"See " + project.title + " in the project gallery"}
          className="block focus-visible:outline-offset-4"
        >
          {media}
        </Link>
      ) : (
        <>
          <div className="mb-5 flex min-w-0 items-start gap-3 sm:mb-7 sm:gap-5">
            <span className="portfolio-serif shrink-0 pt-0.5 text-[clamp(1.6rem,2.3vw,2.4rem)] leading-none" aria-hidden="true">
              ({String(index).padStart(2, "0")})
            </span>
            <div className="min-w-0">
              <h3 className="portfolio-serif break-words text-[clamp(2.15rem,3.2vw,4rem)] leading-[1.05] tracking-[-0.045em]">
                {project.title}
              </h3>
              <p className="mt-2 text-[0.7rem] font-medium uppercase leading-relaxed tracking-[0.08em] opacity-75 sm:text-xs">
                {project.category}
              </p>
            </div>
          </div>
          {media}
          <p className="mt-4 text-xs font-medium leading-relaxed tracking-[0.02em] opacity-75 sm:mt-5">
            {note}
          </p>
        </>
      )}
    </article>
  );
}
