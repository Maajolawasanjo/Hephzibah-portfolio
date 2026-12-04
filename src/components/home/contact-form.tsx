"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { buildInquiryMailto, isValidContactEmail } from "@/lib/contact";
import { site } from "@/config/site";

export function ContactForm({ recipient }: { recipient: string | null }) {
  const [composerOpened, setComposerOpened] = useState(false);
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!recipient || !isValidContactEmail(recipient)) return;
    const values = new FormData(event.currentTarget);
    const name = String(values.get("name") ?? "").trim().slice(0, 100);
    const senderEmail = String(values.get("email") ?? "").trim().slice(0, 254);
    const message = String(values.get("message") ?? "").trim().slice(0, 3000);
    if (!name || !isValidContactEmail(senderEmail) || !message) return;
    window.location.href = buildInquiryMailto(recipient, { name, senderEmail, service: "General enquiry", message });
    setComposerOpened(true);
  }
  const fieldClass = "motion-field block w-full min-h-11 border-b border-brand-burgundy/45 bg-transparent py-2 text-brand-burgundy placeholder:text-brand-burgundy/45 focus-visible:outline-2";
  const labelClass = "block text-sm font-medium";
  return (
    <form onSubmit={onSubmit}>
      <fieldset disabled={!recipient} className="min-w-0 space-y-5">
        <legend className="sr-only">Project enquiry</legend>
        <div>
          <label htmlFor="inquiry-name" className={labelClass}>Your Name</label>
          <input id="inquiry-name" name="name" autoComplete="name" maxLength={100} required className={fieldClass} placeholder="John Doe" />
        </div>
        <div>
          <label htmlFor="inquiry-email" className={labelClass}>Your Email</label>
          <input id="inquiry-email" name="email" type="email" autoComplete="email" maxLength={254} required className={fieldClass} placeholder="hello@example.com" />
        </div>
        <div>
          <label htmlFor="inquiry-message" className={labelClass}>Your Message</label>
          <textarea id="inquiry-message" name="message" rows={3} minLength={10} maxLength={3000} required className={fieldClass + " resize-y"} placeholder="Hi, I have a project in mind..." />
        </div>
        <div className="flex justify-end">
          <button type="submit" disabled={!recipient} className="portfolio-serif inline-flex min-h-11 items-center gap-2 text-3xl transition-opacity hover:opacity-70 disabled:opacity-40">Submit <span aria-hidden="true">✦</span></button>
        </div>
      </fieldset>
      {recipient ? <p className="mt-2 text-xs leading-relaxed">Opens a draft in your email application for you to send.</p> : <p id="contact-status" className="mt-2 text-xs">Email enquiries are unavailable. <a className="underline" href={site.contact.whatsappHref}>Contact me on WhatsApp.</a></p>}
      {composerOpened && <p role="status" className="mt-3 text-sm">Please review and send the draft in your email application. Nothing has been sent automatically.</p>}
    </form>
  );
}
