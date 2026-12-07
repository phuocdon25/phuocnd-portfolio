import Link from "next/link";
import type { Dictionary } from "@/data/content.vi";
import type { Locale } from "@/i18n/config";
import Section from "./Section";
import Arrow from "./Arrow";
import SkillIcon from "./SkillIcon";

export default function Skills({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const { skills } = dict;

  return (
    <Section id="skills" title={skills.title} eyebrow={skills.eyebrow}>
      <p className="skills-intro">{skills.intro}</p>
      {skills.draftNotice && <p className="skills-draft-note">{skills.draftNotice}</p>}
      {skills.groups.length > 0 && <nav className="skills-index" aria-label={skills.indexLabel}>
        {skills.groups.map((group, index) => <a key={group.title} href={`#skill-category-${index + 1}`}>{group.title}</a>)}
      </nav>}
      {skills.groups.length > 0 ? (
        <div className="skill-groups">
          {skills.groups.map((group, index) => (
            <section className="skill-group" id={`skill-category-${index + 1}`} key={group.title} aria-labelledby={`skill-group-${index}`}>
              <header>
                <span className="skill-group-number" aria-hidden>{String(index + 1).padStart(2, "0")}</span>
                <h2 id={`skill-group-${index}`}>{group.title}</h2>
                {group.description && <p>{group.description}</p>}
              </header>
              <ul className="technology-list">
                {group.technologies.map((technology) => <li key={technology}><SkillIcon name={technology} category={group.title} /><h3>{technology}</h3></li>)}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <div className="portfolio-empty">
          <h2>{skills.emptyTitle}</h2>
          <p>{skills.emptyText}</p>
        </div>
      )}
      <div className="skills-footer"><Link href={`/${locale}/experience`} className="text-link">{skills.experienceLabel}<Arrow className="h-4 w-4" /></Link></div>
    </Section>
  );
}
