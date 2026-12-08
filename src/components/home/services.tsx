import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { serviceDetails } from "@/content/services";

export function Services() {
  return (
    <Section id="services" aria-labelledby="services-heading" className="bg-brand-lilac text-brand-purple">
      <Container>
        <div className="grid min-w-0 gap-12 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="mb-5 text-xs font-medium uppercase tracking-wide">(Creative services)</p>
            <h2 id="services-heading" className="portfolio-serif text-[clamp(3.5rem,6.5vw,7rem)] leading-[0.96] tracking-[-0.045em]">What I <em className="block">create.</em></h2>
          </div>
          <div className="min-w-0 border-t border-brand-burgundy/20">
            {serviceDetails.map((service) => (
              <article key={service.id} id={service.id} aria-labelledby={service.id + "-heading"} className="min-w-0 border-b border-brand-burgundy/20 py-8 sm:py-10">
                <div className="flex items-start justify-between gap-4">
                  <h3 id={service.id + "-heading"} className="portfolio-serif text-[clamp(2rem,3.2vw,3.5rem)] leading-tight tracking-[-0.035em]">{service.title}</h3>
                  <span aria-hidden="true" className="shrink-0 pt-2 text-xl">✦</span>
                </div>
                <p className="mt-4 max-w-[52ch] text-base leading-relaxed">{service.summary}</p>
                <p className="mt-4 max-w-[52ch] text-sm leading-relaxed opacity-85"><span className="font-semibold">Best suited for:</span> {service.suitableFor}</p>
                <p className="mt-4 text-xs leading-relaxed opacity-80">{service.possibleDeliverables.join(" · ")}</p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
