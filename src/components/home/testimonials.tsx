import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { getApprovedTestimonials } from "@/content/testimonials";

export function Testimonials() {
  const items = getApprovedTestimonials();
  if (!items.length) return null;
  return (
    <Section id="testimonials" aria-labelledby="testimonials-heading" className="border-t border-brand-burgundy/15 bg-brand-cream text-brand-burgundy">
      <Container>
        <p className="text-center text-xs font-medium uppercase tracking-wide">(Client perspectives)</p>
        <h2 id="testimonials-heading" className="portfolio-serif mt-5 text-center text-[clamp(3rem,6vw,6rem)] leading-[0.96] tracking-[-0.045em]">In their <em>words.</em></h2>
        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          {items.map((item) => (
            <figure key={item.name + item.quote} className="border-t border-brand-burgundy/15 pt-7">
              <blockquote className="portfolio-serif text-[clamp(1.65rem,2.6vw,2.7rem)] leading-snug">“{item.quote}”</blockquote>
              <figcaption className="mt-6 text-sm leading-relaxed"><span className="font-semibold">{item.name}</span><span className="block opacity-80">{item.role}{item.context ? " · " + item.context : ""}</span></figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </Section>
  );
}
