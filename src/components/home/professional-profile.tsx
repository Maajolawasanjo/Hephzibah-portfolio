import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { experienceHighlights, professionalProfile } from "@/content/professional";

/** Open vertical experience timeline; undated client projects are not employment claims. */
export function ProfessionalExperience() {
  return (
    <Section id="experience" aria-labelledby="experience-heading" className="theme-inverse bg-brand-burgundy text-brand-cream">
      <Container>
        <div className="grid min-w-0 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div className="min-w-0 lg:sticky lg:top-32 lg:self-start">
            <p className="mb-6 text-xs font-medium uppercase tracking-wide">(My creative journey)</p>
            <h2 id="experience-heading" className="portfolio-serif text-[clamp(3.5rem,6.5vw,7rem)] leading-[0.96] tracking-[-0.045em]">
              <span className="block">Creative</span>
              <span className="block italic">Experience.</span>
            </h2>
            <p className="mt-7 max-w-[35ch] text-base leading-relaxed">
              A journey through brand identity, visual storytelling and creative collaborations.
            </p>
          </div>

          <ol data-experience-timeline className="relative min-w-0 border-l border-brand-cream/45 pl-7 sm:pl-12">
            {experienceHighlights.map((experience) => {
              const current = experience.status === "Present";
              return (
                <li key={experience.number} className="relative min-w-0 pb-12 last:pb-0 sm:pb-16">
                  <span aria-hidden="true" className={`absolute left-[-1.75rem] top-2 h-3.5 w-3.5 -translate-x-1/2 rounded-full border border-brand-cream sm:left-[-3rem] ${current ? "bg-brand-lavender ring-4 ring-brand-lavender/20" : "bg-[var(--brand-surface)]"}`} />
                  <article className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-[0.1em]">{current ? "Present · Current role" : experience.status}</p>
                    <h3 className="portfolio-serif mt-3 break-words text-[clamp(2.5rem,4vw,4.5rem)] leading-[1.02] tracking-[-0.045em]">{experience.title}</h3>
                    <p className="mt-3 text-base font-semibold">{experience.role}</p>
                    <p className="mt-1 text-sm opacity-80">{experience.industry}</p>
                    <p className="mt-5 max-w-[55ch] text-base leading-relaxed">{experience.summary}</p>
                    <ul aria-label={experience.title + " key contributions"} className="mt-4 max-w-[55ch] list-disc space-y-1.5 pl-5 text-sm leading-relaxed sm:text-base">
                      {experience.contributions.slice(0, 3).map((contribution) => <li key={contribution}>{contribution}</li>)}
                    </ul>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </Section>
  );
}

export function ProfessionalSkills() {
  return (
    <Section id="skills" aria-labelledby="skills-heading" className="bg-brand-cream text-brand-burgundy">
      <Container>
        <p className="text-center text-xs font-medium uppercase tracking-wide">(Core disciplines)</p>
        <h2 id="skills-heading" className="portfolio-serif mt-5 text-center text-[clamp(3.5rem,7vw,7rem)] leading-[0.96] tracking-[-0.045em]">My <em>skills.</em></h2>
        <div className="mt-14 grid min-w-0 gap-x-12 sm:mt-20 md:grid-cols-2">
          {professionalProfile.competencies.map((skill) => (
            <article key={skill.name} className="grid min-w-0 grid-cols-[1.5rem_minmax(0,1fr)] gap-3 border-t border-brand-burgundy/15 py-7 sm:py-9">
              <span aria-hidden="true" className="pt-1 text-lg">✦</span>
              <div className="min-w-0">
                <h3 className="portfolio-serif text-[clamp(1.8rem,2.6vw,2.75rem)] leading-tight tracking-[-0.025em]">{skill.name}</h3>
                <p className="mt-3 max-w-[44ch] text-sm leading-relaxed sm:text-base">{skill.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/** Compact, date-free education and training index. */
export function ProfessionalEducation() {
  return (
    <Section id="education" compact aria-labelledby="education-heading" className="border-t border-brand-burgundy/15 bg-brand-cream text-brand-burgundy">
      <Container>
        <div className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div>
            <p className="mb-5 text-xs font-medium uppercase tracking-wide">(Learning &amp; growth)</p>
            <h2 id="education-heading" className="portfolio-serif text-[clamp(3rem,5.5vw,6rem)] leading-[0.96] tracking-[-0.045em]">Education <em className="block">&amp; training.</em></h2>
          </div>
          <div className="min-w-0 border-t border-brand-burgundy/15">
            {professionalProfile.learning.map((item) => (
              <article key={item.institution} className="grid min-w-0 gap-2 border-b border-brand-burgundy/15 py-6 sm:py-8">
                <p className="text-xs font-medium uppercase tracking-wide opacity-80">{item.status}</p>
                <h3 className="portfolio-serif text-[clamp(1.8rem,3vw,3rem)] leading-tight tracking-[-0.035em]">{item.institution}</h3>
                <p className="max-w-[52ch] text-sm leading-relaxed sm:text-base">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
