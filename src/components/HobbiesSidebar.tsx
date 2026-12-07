"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dictionary } from "@/data/content.vi";
import type { Locale } from "@/i18n/config";
import { icons } from "./icons";

export default function HobbiesSidebar({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const pathname = usePathname();
  const items = [{ href: `/${locale}/hobbies`, label: dict.guitar.title, icon: dict.guitar.icon }, { href: `/${locale}/hobbies/running`, label: dict.running.title, icon: dict.running.icon }];
  return (
    <header className="hobbies-masthead"><div className="page-masthead"><span aria-hidden>/05</span><div><p>{dict.editorial.hobbyNote}</p><h1>{dict.hobbiesTitle}</h1></div></div><nav aria-label={dict.hobbiesTitle} className="hobby-tabs">{items.map(item => { const Icon = icons[item.icon];return <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>{Icon && <Icon aria-hidden="true" width={18} height={18} />}{item.label}</Link>;})}</nav></header>
  );
}
