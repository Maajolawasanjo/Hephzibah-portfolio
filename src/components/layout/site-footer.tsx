import Link from "next/link";
import { site } from "@/config/site";

/** Lightweight global footer; the complete contact experience lives at /contact. */
export function SiteFooter() {
  return (
    <footer className="bg-brand-purple px-6 py-10 text-brand-paper sm:px-12">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-6">
        <div>
          <p className="portfolio-serif text-2xl">{site.brand}</p>
          <p className="mt-2 text-xs opacity-75">© {new Date().getFullYear()} {site.name}</p>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-sm">
          <Link href="/projects" className="hover:opacity-70">Projects</Link>
          <Link href="/about" className="hover:opacity-70">About</Link>
          <Link href="/contact" className="hover:opacity-70">Contact ↗</Link>
        </div>
      </div>
    </footer>
  );
}