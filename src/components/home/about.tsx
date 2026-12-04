import { aboutContent } from "@/content/about";

/** Open editorial portrait in words, with a compact first-person biography. */
export function About() {
  return (
    <section id="about" aria-labelledby="about-heading"
      className="grid min-w-0 bg-brand-cream text-brand-burgundy min-h-screen lg:min-h-screen lg:grid-cols-[61%_39%]">
      <div data-about-manifesto className="flex min-w-0 items-center justify-center px-6 py-20 sm:px-12 sm:py-24 lg:border-r lg:border-brand-burgundy/15 lg:py-28">
        <div className="w-full max-w-[32rem]">
          <p className="mb-4 text-xs font-medium uppercase tracking-wide">(Who am I)</p>
          <h2 id="about-heading" className="portfolio-serif text-[clamp(3.8rem,7vw,8rem)] leading-[0.96] tracking-[-0.05em]">
            <span className="block">Creativity</span>
            <span className="block">Purpose</span>
            <span className="block">Quality</span>
          </h2>
          <span aria-hidden="true" className="mt-6 block text-center text-xl">•</span>
        </div>
      </div>
      <div data-about-biography className="flex min-w-0 items-center justify-center px-6 pb-20 sm:px-12 lg:px-[clamp(2rem,3vw,4rem)] lg:py-24">
        <div className="w-full max-w-[29rem]">
          <span aria-hidden="true" className="mb-9 block text-center text-xl">◌</span>
          <div className="space-y-5 text-[clamp(1rem,1.05vw,1.125rem)] leading-relaxed">
            <p>{aboutContent.intro} {aboutContent.body[0]}</p>
            <p>{aboutContent.body[1]} {aboutContent.body[2]}</p>
          </div>
          <span aria-hidden="true" className="mt-8 block text-center text-xl">✣</span>
        </div>
      </div>
    </section>
  );
}
