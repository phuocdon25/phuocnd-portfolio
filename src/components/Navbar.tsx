"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dictionary } from "@/data/content.vi";
import { locales, type Locale } from "@/i18n/config";
import ThemeToggle from "./ThemeToggle";

function pickLocale(locale: Locale) {
  document.cookie = `locale=${locale}; path=/; max-age=31536000`;
}

export default function Navbar({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const pathNoLocale = pathname.replace(new RegExp(`^/(${locales.join("|")})`), "");
  const navigation = [{ href: "", label: dict.editorial.home }, ...dict.navItems];

  function closeMenu() { setOpen(false); }

  return (
    <header className="journal-header" onKeyDown={(event) => {
      if (event.key === "Escape" && open) { closeMenu(); menuButton.current?.focus(); }
    }}>
      <div className="journal-header-inner">
        <Link href={`/${locale}`} className="journal-brand" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden>p<span>.</span></span>
          <span><span className="brand-name">{dict.editorial.signature}</span><span className="brand-subtitle">PERSONAL PORTFOLIO</span></span>
        </Link>
        <button ref={menuButton} className="journal-menu-button" onClick={() => setOpen(value => !value)} aria-expanded={open} aria-controls="journal-navigation" aria-label={locale === "vi" ? "Menu điều hướng" : "Navigation menu"}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5"><path d={open ? "m6 6 12 12M6 18 18 6" : "M4 8h16M4 16h16"} /></svg>
        </button>
        <div id="journal-navigation" className={`journal-navigation${open ? " is-open" : ""}`}>
          <nav aria-label={locale === "vi" ? "Điều hướng chính" : "Main navigation"}>
            {navigation.map(item => {
              const href = `/${locale}${item.href}`;
              const active = item.href ? pathname === href || pathname.startsWith(href + "/") : pathname === href;
              return <Link key={item.href} href={href} onClick={closeMenu} aria-current={active ? "page" : undefined} className={active ? "is-active" : ""}>{item.label}</Link>;
            })}
          </nav>
          <div className="journal-utilities"><div className="journal-languages">
            {/* A locale switch replaces the root document language and reruns theme initialization. */}
            {locales.map(language => <a key={language} href={`/${language}${pathNoLocale}`} lang={language} hrefLang={language} aria-label={language === "vi" ? "Tiếng Việt" : "English"} aria-current={language === locale ? "true" : undefined} onClick={() => { pickLocale(language); closeMenu(); }}>{language.toUpperCase()}</a>)}
          </div><ThemeToggle locale={locale} /></div>
        </div>
      </div>
    </header>
  );
}
