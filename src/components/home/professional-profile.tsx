import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Heading, Text } from "@/components/ui/typography";
import { experienceHighlights, professionalProfile } from "@/content/professional";

/** Open vertical experience timeline; undated client projects are not employment claims. */
export function ProfessionalExperience() {
  return (
    <Section id="experience" aria-labelledby="experience-heading" className="border-t border-brand-burgundy/15 bg-brand-cream text-brand-burgundy">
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

          <ol data-experience-timeline className="relative min-w-0 border-l border-brand-burgundy/35 pl-7 sm:pl-12">
            {experienceHighlights.map((experience) => {
              const current = experience.status === "Present";
              return (
                <li key={experience.number} className="relative min-w-0 pb-12 last:pb-0 sm:pb-16">
                  <span aria-hidden="true" className={`absolute left-[-1.75rem] top-2 h-3.5 w-3.5 -translate-x-1/2 rounded-full border border-brand-burgundy sm:left-[-3rem] ${current ? "bg-brand-burgundy ring-4 ring-brand-burgundy/15" : "bg-brand-cream"}`} />
                  <article className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-[0.1em]">{current ? "Present · Current role" : experience.status}</p>
                    <h3 className="portfolio-serif mt-3 break-words text-[clamp(2.5rem,4vw,4.5rem)] leading-[1.02] tracking-[-0.045em]">{experience.title}</h3>
                    <p className="mt-3 text-base font-semibold">{experience.role}</p>
                    <p className="mt-1 text-sm opacity-80">{experience.industry}</p>
                    <p className="mt-5 max-w-[55ch] text-base leading-relaxed">{experience.summary}</p>
                    <ul aria-label={experience.title + " key contributions"} className="mt-4 max-w-[55ch] list-disc space-y-1.5 pl-5 text-sm leading-relaxed sm:text-base">
                      {experience.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
                    </ul>
                    <p className="mt-5 text-xs font-medium uppercase tracking-wide opacity-80">{experience.tags.join(" · ")}</p>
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
    <Section id="skills" compact aria-labelledby="skills-heading" className="bg-soft">
      <Container>
        <div className="grid min-w-0 gap-7 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <Text variant="label" muted className="mb-7">Core disciplines</Text>
            <Heading id="skills-heading" level={2} size="lg" className="max-w-[12ch]">
              My skills.
            </Heading>
          </div>
          <div className="min-w-0 lg:col-span-5">
            <Text variant="lead" className="max-w-[42ch]">
              A practical mix of identity design, visual communication and client collaboration.
            </Text>
          </div>
        </div>

        <div className="mt-12 grid min-w-0 gap-x-12 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {professionalProfile.competencies.map((skill, index) => (
            <article key={skill.name} className="min-w-0 border-t border-rule py-7 sm:py-8">
              <Text variant="label" muted className="mb-5">
                {String(index + 1).padStart(2, "0")}
              </Text>
              <Heading level={3} size="md" className="max-w-[18ch] !font-normal">
                {skill.name}
              </Heading>
              <Text className="mt-4 max-w-[42ch]">{skill.detail}</Text>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function ProfessionalEducation() {
  return (
    <Section id="education" compact aria-labelledby="education-heading" className="bg-brand-cream">
      <Container>
        <div className="grid min-w-0 gap-7 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="min-w-0 lg:col-span-8">
            <Text variant="label" muted className="mb-7">Learning & growth</Text>
            <Heading id="education-heading" level={2} size="lg">
              Education &amp; training.
            </Heading>
          </div>
          <div className="min-w-0 lg:col-span-4 lg:pb-2">
            <Text variant="lead" className="max-w-[40ch]">
              Academic learning and design courses that continue to shape the practice.
            </Text>
          </div>
        </div>

        <div className="mt-12 border-t border-rule sm:mt-16">
          {professionalProfile.learning.map((item, index) => (
            <article
              key={item.institution}
              className="grid min-w-0 gap-4 border-b border-rule py-7 sm:py-9 lg:grid-cols-[4rem_minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-10"
            >
              <Text variant="label" muted className="pt-1">
                {String(index + 1).padStart(2, "0")}
              </Text>
              <div className="min-w-0">
                <Heading level={3} size="md" className="!font-normal">{item.institution}</Heading>
                <Text variant="small" muted className="mt-2">{item.status}</Text>
              </div>
              <Text className="max-w-[50ch]">{item.description}</Text>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
