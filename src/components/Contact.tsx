"use client";

import { useId, useState } from "react";
import type { Dictionary } from "@/data/content.vi";
import Section from "./Section";
import Arrow from "./Arrow";
import { icons } from "./icons";

export default function Contact({ dict }: { dict: Dictionary }) {
  const [previewed, setPreviewed] = useState(false);
  const messageId = useId();
  const f = dict.contact.fields;
  return (
    <Section id="contact" title={dict.editorial.contact} eyebrow={dict.editorial.contactNote}>
      <div className="contact-editorial"><div className="contact-letter"><span className="eyebrow">CONTACT</span><h2>{dict.editorial.footerHeading}</h2><p>{dict.editorial.footerText}</p><a className="contact-email" href={`mailto:${dict.profile.email}`}>{dict.profile.email}<Arrow className="h-5 w-5 shrink-0" /></a><p className="handwritten contact-signoff">{dict.profile.name}</p><div className="contact-socials">{dict.socials.map(social => { const Icon = icons[social.icon]; return <a key={social.icon} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} title={social.label}>{Icon && <Icon aria-hidden="true" />}</a>; })}</div></div>
        <form className="contact-paper" onSubmit={event => { event.preventDefault(); setPreviewed(true); }}>
          <h2>{dict.contact.formTitle}</h2><p className="form-notice" id={`${messageId}-notice`}>{dict.editorial.formNotice}</p>
          {previewed ? <p role="status" className="empty-note">{dict.editorial.formPreview}</p> : <div className="contact-fields"><div className="form-pair"><Field {...f.name} type="text" name="name" autoComplete="name" /><Field {...f.email} type="email" name="email" autoComplete="email" /></div><Field {...f.phone} type="tel" name="phone" autoComplete="tel" /><div><label htmlFor={messageId}>{f.message.label} <span aria-hidden>*</span></label><textarea id={messageId} required name="message" rows={4} placeholder={f.message.placeholder} /></div><button className="ink-button" type="submit" aria-describedby={`${messageId}-notice`}>{dict.contact.submitLabel}<Arrow className="h-4 w-4" /></button></div>}
        </form>
      </div>
    </Section>
  );
}

function Field({ label, placeholder, type, name, autoComplete }: { label: string; placeholder: string; type: string; name: string; autoComplete: string }) {
  const id = useId();
  return <div><label htmlFor={id}>{label} <span aria-hidden>*</span></label><input id={id} required type={type} name={name} autoComplete={autoComplete} placeholder={placeholder} /></div>;
}
