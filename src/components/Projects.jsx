import { Section } from "./Sections.jsx";
import { projects } from "../data/content.js";

const Project = ({ name, description, tech = [], role, github, demo }) => (
  <article className="project">
    <h3>{name}</h3>
    <div>
      <p>{description}</p>
      {role && <p className="role"><em>My part:</em> {role}</p>}
      <p className="faint">{tech.join(", ")}</p>
      <p className="links">
        {github && <a className="ln" href={github} target="_blank" rel="noreferrer">GitHub</a>}
        {demo && <a className="ln" href={demo} target="_blank" rel="noreferrer">Live demo</a>}
      </p>
    </div>
  </article>
);

export default function Projects() {
  return (
    <Section id="projects" title="Selected projects">
      <p className="statement small">I'm currently strengthening my programming and development fundamentals, with a focus on turning what I learn into practical projects.</p>
      <div className="projects">
        {projects.map((p) => <Project key={p.name} {...p} />)}
        <article className="project empty">
          <h3>The first project goes here.</h3>
          <p className="faint">Name, description, technologies, what I contributed, and links to the code and a live demo.</p>
        </article>
      </div>
    </Section>
  );
}
