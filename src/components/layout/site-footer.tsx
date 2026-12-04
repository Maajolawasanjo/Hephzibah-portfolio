import { Contact } from "@/components/home/contact";
import { site } from "@/config/site";

/** Shared contact and copyright composition on every page. */
export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden bg-brand-cream text-brand-burgundy">
      <Contact />
      <div className="relative bg-brand-cream py-6 text-center text-xs uppercase tracking-wide">
        (© {new Date().getFullYear()} {site.brand})
      </div>
    </footer>
  );
}
