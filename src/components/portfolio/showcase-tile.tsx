import Image from "next/image";
import Link from "next/link";
import type { ShowcaseEntry } from "@/content/showcase";

/** Image-first cards with titles revealed on interaction. */
export function ShowcaseTile({ project, placement, galleryMediaClass }: {
  project: ShowcaseEntry;
  index: number;
  placement: "home" | "gallery";
  galleryMediaClass?: string;
}) {
  const isHome = placement === "home";
  const note = project.imageSource === "original-artwork" ? project.category : project.imageSource === "temporary-layout"
    ? "Temporary composition · Artwork to follow"
    : project.type === "verified-client"
      ? "Reference image · Original client artwork to follow"
      : "Visual reference · Not client work";

  const media = (
    <div data-project-media className={[
      "group relative isolate w-full overflow-hidden bg-brand-cream",
      isHome
        ? "rounded-[14px] aspect-square sm:aspect-[5/4]"
        : "rounded-[14px]",
      !isHome ? (galleryMediaClass ?? "aspect-square") : "",
    ].join(" ")}>
      <Image
        src={project.image}
        alt={project.imageAlt}
        fill
        unoptimized
        sizes={isHome ? "(max-width: 1023px) 100vw, 54vw" : "(max-width: 767px) 100vw, (max-width: 1279px) 45vw, 40vw"}
        className={`object-contain object-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.035] motion-safe:group-focus-within:scale-[1.035] motion-reduce:transition-none`}
      />
      <div data-project-overlay className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#66001F]/80 via-[#66001F]/30 to-transparent px-5 pb-5 pt-24 text-brand-cream transition-opacity duration-500 ease-out motion-reduce:transition-none sm:px-7 sm:pb-7 [@media(hover:hover)_and_(pointer:fine)]:opacity-0 group-hover:!opacity-100 group-focus-within:!opacity-100 group-focus:!opacity-100">
        <h3 className="portfolio-serif break-words text-[clamp(1.8rem,3vw,3.5rem)] leading-none tracking-[-0.045em] transition-transform duration-500 ease-out motion-safe:[@media(hover:hover)_and_(pointer:fine)]:translate-y-4 motion-safe:group-hover:!translate-y-0 motion-safe:group-focus-within:!translate-y-0">
          {project.title}
        </h3>
        <p className="mt-2 text-xs leading-snug transition-transform duration-500 delay-75 ease-out motion-safe:[@media(hover:hover)_and_(pointer:fine)]:translate-y-3 motion-safe:group-hover:!translate-y-0 motion-safe:group-focus-within:!translate-y-0">{note}</p>
      </div>
    </div>
  );

  return (
    <article id={project.slug} data-showcase-type={project.type} className="group min-w-0 scroll-mt-28">
      {isHome ? (
        <Link href={"/projects#" + project.slug}
          aria-label={"See " + project.title + " in the project gallery"}
          className="block focus-visible:outline-offset-4">
          {media}
        </Link>
      ) : (
        <div tabIndex={0} className="rounded-[14px] focus-visible:outline-offset-4">
          {media}
        </div>
      )}
    </article>
  );
}
