import { about, education, achievements } from "../data/content.js";

export function Section({ id, title, children, className = "" }) {
  return (
    <section id={id} className={`section wrap ${className}`} aria-labelledby={`${id}-t`}>
      <h2 id={`${id}-t`}>{title}</h2>
      <div className="body">{children}</div>
    </section>
  );
}

export const About = () => (
  <Section id="about" title="About">
    <p className="statement">{about[0]}</p>
    <div className="two-col">{about.slice(1).map((p) => <p key={p}>{p}</p>)}</div>
  </Section>
);

export const Achievements = () => (
  <Section id="achievements" title="Experience & achievements">
    <ul className="rows">
      {achievements.map((a) => (
        <li key={a.title}><h3>{a.title}</h3><p>{a.text}</p></li>
      ))}
    </ul>
  </Section>
);

export const Education = () => (
  <Section id="education" title="Education">
    <h3 className="degree">{education.degree}</h3>
    <p>{education.school}. {education.status}.</p>
    <p className="faint">{education.graduation}. {education.cgpa}.</p>
  </Section>
);
