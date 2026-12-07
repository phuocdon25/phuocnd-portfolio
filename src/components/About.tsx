import type { Dictionary } from "@/data/content.vi";
import Section from "./Section";

export default function About({ dict }: { dict: Dictionary }) {
  const { about, profile } = dict;
  const parts = about.introTemplate.split("{current}");
  return (
    <Section id="about" title={about.title} eyebrow={dict.editorial.aboutNote}>
      <div className="about-editorial">
        <aside className="profile-note"><span className="eyebrow">ABOUT ME</span><div className="profile-initial" aria-hidden>p.</div><h2>{profile.name}</h2><p>{about.currentRole}</p><div className="profile-signature handwritten">{dict.editorial.signature}</div></aside>
        <div className="about-story"><h2>{about.greeting}</h2><p className="about-lead">{parts[0]}<strong>{about.currentRole}</strong>{parts[1]}</p>{about.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}</div>
      </div>
    </Section>
  );
}
