import Link from "next/link";
import { site } from "@/config/site";

/** A concise final invitation that keeps the homepage focused on the work. */
export function ClosingInvitation() {
  return (
    <section aria-labelledby="closing-heading" className="relative isolate overflow-hidden bg-brand-purple px-6 py-24 text-brand-paper sm:px-12 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[55%]"
        style={{ background: "radial-gradient(ellipse 48% 100% at 50% 110%, rgba(170,122,217,.32), transparent 72%)" }} />
      <div className="mx-auto max-w-[1100px]">
        <p className="text-xs font-medium uppercase tracking-[.15em]">(Have something in mind?)</p>
        <div className="mt-8 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="closing-heading" className="portfolio-serif max-w-[12ch] text-[clamp(3.5rem,8vw,8rem)] leading-[.9] tracking-[-.06em]">
            Have a vision? <em>Let&apos;s bring it to life.</em>
          </h2>
          <div className="flex shrink-0 flex-col items-start gap-4 lg:pb-3">
            <Link href="/contact" className="inline-flex min-h-12 items-center gap-4 rounded-full bg-brand-lilac px-7 py-3 text-sm font-semibold text-brand-purple transition-transform hover:-translate-y-0.5">
              Start a project <span aria-hidden="true">↗</span>
            </Link>
            <a href={site.contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 text-sm underline underline-offset-4 transition-opacity hover:opacity-70">
              Let&apos;s talk on WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
