import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { EditorialImage } from "@/components/ui/editorial-image";
import { getApprovedTools } from "@/content/supporting";
import type { EditorialMediaKey } from "@/content/editorial-media";

const softwareImages: Record<string, EditorialMediaKey> = {
  "Adobe Photoshop": "photoshop",
  "Adobe Illustrator": "illustrator",
  PixelLab: "pixellab",
};

export function Toolkit() {
  const tools = getApprovedTools();
  if (!tools.length) return null;
  return (
    <Section id="toolkit" compact aria-labelledby="toolkit-heading" className="border-y border-brand-burgundy/15 bg-brand-cream text-brand-burgundy">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
          <div>
            <p className="mb-5 text-xs font-medium uppercase tracking-wide">(Tools of the craft)</p>
            <h2 id="toolkit-heading" className="portfolio-serif text-[clamp(3rem,5vw,5.5rem)] leading-[0.96] tracking-[-0.045em]">Creative <em>tools.</em></h2>
          </div>
          <ul className="grid min-w-0 grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3">
            {tools.map((tool) => (
              <li key={tool.name} className="flex min-w-0 flex-col items-center text-center">
                {softwareImages[tool.name] && <EditorialImage asset={softwareImages[tool.name]} sizes="80px" showCaption={false} fit="contain" className="w-16 sm:w-20" imageClassName="!border-0 !bg-transparent !p-0" />}
                <h3 className="mt-4 break-words text-sm font-medium sm:text-base">{tool.name}</h3>
                <p className="mt-1 text-xs opacity-80">{tool.category}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
