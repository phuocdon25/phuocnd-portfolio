import Link from "next/link";
import type { Dictionary } from "@/data/content.vi";
import type { Locale } from "@/i18n/config";
import Section from "./Section";
import Arrow from "./Arrow";

export default function Experience({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const { experience, profile } = dict;
  const hasCv = profile.cvUrl && profile.cvUrl !== "#";

  return (
    <Section id="experience" title={experience.title} eyebrow={dict.editorial.experienceNote}>
      <div className="experience-intro">
        <p>{experience.intro}</p>
        {hasCv && <a href={profile.cvUrl} className="text-link">{experience.cvLabel}<Arrow className="h-4 w-4 rotate-90" /></a>}
      </div>
      <div className="career-layout">
        <div className="company-history">
          <h2>{experience.workTitle}</h2>
          {experience.work.length > 0 ? experience.work.map((work) => (
            <article className="work-entry" key={`${work.company}-${work.period}`}>
              {work.period && <p className="work-period">{work.period}</p>}
              <h3>{work.company}</h3>
              <ol className="company-roles">
                {work.roles.map((role) => (
                  <li key={`${role.title}-${role.period}`}>
                    <h4>{role.title}</h4>
                    <p className="role-period">{role.period}</p>
                    {role.description && <p>{role.description}</p>}
                  </li>
                ))}
              </ol>
            </article>
          )) : (
            <div className="portfolio-empty">
              <h3>{experience.emptyTitle}</h3>
              <p>{experience.emptyText}</p>
            </div>
          )}
        </div>
        <aside className="career-skills-note">
          <h2>{dict.skills.title}</h2>
          <p>{experience.skillsText}</p>
          <Link href={`/${locale}/skills`} className="text-link">{experience.skillsLabel}<Arrow className="h-4 w-4" /></Link>
        </aside>
      </div>
    </Section>
  );
}
