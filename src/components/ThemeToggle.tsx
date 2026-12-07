"use client";

import { useSyncExternalStore } from "react";
import type { Locale } from "@/i18n/config";
import { icons } from "./icons";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

function getTheme() {
  return document.documentElement.classList.contains("dark");
}

export default function ThemeToggle({ locale }: { locale: Locale }) {
  const dark = useSyncExternalStore(subscribe, getTheme, () => false);

  function toggle() {
    const next = !getTheme();
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Theme switching remains available when browser storage is disabled.
    }
  }

  const Icon = dark ? icons.sun : icons.moon;
  return (
    <button
      onClick={toggle}
      aria-label={locale === "vi" ? "Đổi giao diện sáng/tối" : "Toggle light/dark theme"}
      aria-pressed={dark}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-200 hover:border-primary hover:bg-primary/5 hover:text-primary"
    >
      <Icon aria-hidden="true" />
    </button>
  );
}
