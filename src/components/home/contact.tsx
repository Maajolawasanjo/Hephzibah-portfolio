import { ContactForm } from "@/components/home/contact-form";
import { getPublicContactEmail } from "@/lib/contact";
import { site } from "@/config/site";

export function Contact() {
  const email = getPublicContactEmail();
  const socials = [
    { label: "LinkedIn", href: site.contact.linkedin, symbol: "in" },
    { label: "Instagram", href: site.contact.instagram, symbol: "◎" },
    { label: "WhatsApp", href: site.contact.whatsappHref, symbol: "◌" },
  ];
  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative isolate overflow-hidden border-t border-brand-burgundy/15 bg-brand-purple px-6 pb-28 pt-20 text-brand-paper sm:px-12 lg:min-h-[calc(100svh-6rem)] lg:px-[12%] lg:pt-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[52%]" style={{background:"radial-gradient(ellipse 40% 100% at 50% 110%, rgba(103,54,152,.85) 0%, rgba(103,54,152,.48) 28%, rgba(170,122,217,.12) 60%, transparent 100%)"}} />
      <div className="relative mx-auto max-w-[54rem] px-5 pb-8 text-center sm:px-12">
        <p className="mb-4 text-xs font-medium uppercase tracking-wide">(Contact details)</p>
        <span aria-hidden="true" className="absolute left-0 top-[30%] text-xl">✦</span>
        <span aria-hidden="true" className="absolute right-0 top-[30%] text-xl">+</span>
        <h2 id="contact-heading" className="portfolio-serif text-[clamp(3rem,6.5vw,7rem)] italic leading-[0.96] tracking-[-0.055em]">
          <span className="block">let&apos;s create</span>
          <span className="block">something together</span>
        </h2>
        <span aria-hidden="true" className="absolute bottom-0 left-0 text-xl">✣</span>
        <span aria-hidden="true" className="absolute bottom-0 right-0 text-xl">⁙</span>
      </div>
      <div className="mx-auto mt-12 grid max-w-[85rem] gap-12 sm:mt-16 lg:mt-20 lg:grid-cols-2 lg:gap-16">
        <div className="flex min-w-0 flex-col items-start justify-between gap-12">
          <div>
            <h3 className="portfolio-serif text-4xl tracking-tight">Social</h3>
            <ul className="mt-4 space-y-1">
              {socials.map(({label,href,symbol}) => (
                <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center gap-2 text-sm transition-opacity hover:opacity-65"><span aria-hidden="true" className="w-5 text-center font-medium">{symbol}</span>{label}</a></li>
              ))}
            </ul>
          </div>
          {email ? <a href={"mailto:"+email} className="portfolio-serif max-w-full break-all text-[clamp(1.4rem,2.1vw,2rem)] hover:underline">{email} <span aria-hidden="true">✣</span></a> : <a href={site.contact.whatsappHref} className="portfolio-serif text-2xl hover:underline">{site.contact.whatsappNumber} <span aria-hidden="true">✣</span></a>}
        </div>
        <ContactForm recipient={email} />
      </div>
    </section>
  );
}
