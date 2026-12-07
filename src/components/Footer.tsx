import Link from "next/link";
import type { Dictionary } from "@/data/content.vi";
import type { Locale } from "@/i18n/config";
import { icons } from "./icons";
import Arrow from "./Arrow";

export default function Footer({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  return (
    <footer className="journal-footer">
      <div className="journal-shell">
        <div className="footer-invitation"><div><p className="eyebrow">GET IN TOUCH</p><h2>{dict.editorial.footerHeading}</h2><p>{dict.editorial.footerText}</p></div><Link href={`/${locale}/contact`} className="ink-button">{dict.editorial.contact}<Arrow className="h-4 w-4" /></Link></div>
        <div className="footer-colophon"><div><span className="handwritten text-lg font-bold">{dict.editorial.signature}</span><p>© {new Date().getFullYear()} {dict.profile.name}</p></div><div className="footer-socials">{dict.socials.map(social => { const Icon = icons[social.icon]; return <a key={social.icon} href={social.href} aria-label={social.label} title={social.label} target="_blank" rel="noopener noreferrer">{Icon && <Icon aria-hidden="true" />}</a>; })}</div><a href="#main-content" className="text-link">{dict.editorial.backTop}<Arrow className="h-4 w-4 -rotate-90" /></a></div>
      </div>
    </footer>
  );
}
