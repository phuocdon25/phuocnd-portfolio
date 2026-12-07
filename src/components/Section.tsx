import type { ReactNode } from "react";

const pageNumbers: Record<string, string> = { about: "01", experience: "02", skills: "03", blog: "04", hobbies: "05", contact: "06" };

export default function Section({ id, title, eyebrow, children }: { id: string; title?: string; eyebrow?: string; children: ReactNode }) {
  return (
    <section id={id} className="journal-shell journal-page scroll-mt-24">
      {title && <header className="page-masthead"><span aria-hidden>/{pageNumbers[id] ?? "04"}</span><div>{eyebrow && <p>{eyebrow}</p>}<h1>{title}</h1></div></header>}
      {children}
    </section>
  );
}
