export function InteriorHeading({
  eyebrow,
  title,
  description,
  inverse = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  inverse?: boolean;
}) {
  return (
    <header className={inverse ? "bg-brand-purple text-brand-paper" : "bg-brand-cream text-brand-purple"}>
      <div className="mx-auto max-w-[1400px] px-6 pb-16 pt-24 sm:px-12 sm:pb-24 sm:pt-32">
        <p className="text-xs font-medium uppercase tracking-[.14em]">({eyebrow})</p>
        <h1 className="portfolio-serif mt-8 max-w-[16ch] text-[clamp(4rem,9vw,9.5rem)] leading-[.88] tracking-[-.065em]">{title}</h1>
        <p className="mt-10 max-w-[51ch] text-base leading-relaxed sm:text-lg">{description}</p>
      </div>
    </header>
  );
}