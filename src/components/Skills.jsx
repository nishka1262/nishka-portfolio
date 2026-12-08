import { Section } from "./Sections.jsx";
import { skills } from "../data/content.js";

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="skill-grid">
        {skills.map(({ title, items }) => (
          <div key={title}>
            <h3>{title}</h3>
            <ul>
              {items.map(([name, status]) => (
                <li key={name} className={status}>{name}{status === "learning" && <span className="sr"> (learning)</span>}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="faint note">Italics mark what I'm still learning.</p>
    </Section>
  );
}
