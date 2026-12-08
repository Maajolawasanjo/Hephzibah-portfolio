import type { Metadata } from "next";
import Link from "next/link";
import { InteriorHeading } from "@/components/layout/interior-heading";
import { Services } from "@/components/home/services";
import { Process } from "@/components/home/process";

export const metadata: Metadata = {
  title: "Creative Services",
  description: "Explore logo design, brand identity, social media branding and visual content services at Hephie Creatives.",
};

export default function ServicesPage() {
  return (
    <>
      <InteriorHeading eyebrow="Working together" title="Services." description="From the first idea to a visual identity you can use, discover what we can create together." />
      <Services />
      <Process />
      <section className="bg-brand-cream px-6 py-20 text-center text-brand-purple sm:px-12">
        <h2 className="portfolio-serif text-[clamp(2.8rem,5vw,5rem)]">Have a project in <em>mind?</em></h2>
        <p className="mx-auto mt-5 max-w-[48ch] leading-relaxed">Share the vision and let&apos;s explore the right direction for your brand.</p>
        <Link href="/contact" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-brand-purple px-7 py-3 text-sm text-brand-paper">Start a conversation ↗</Link>
      </section>
    </>
  );
}