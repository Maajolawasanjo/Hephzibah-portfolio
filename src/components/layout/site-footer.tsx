import { Contact } from "@/components/home/contact";
import { site } from "@/config/site";

/** Shared contact and copyright composition on every page. */
export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden bg-brand-cream text-brand-burgundy">
      <Contact />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 py-6 text-center text-xs uppercase tracking-wide text-brand-cream">
        (© {new Date().getFullYear()} {site.brand})
      </div>
    </footer>
  );
}
