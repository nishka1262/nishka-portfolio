import { Section } from "./Sections.jsx";
import { profile } from "../data/content.js";

export default function Contact() {
  return (
    <Section id="contact" title="Contact" className="dark">
      <p className="statement">I'm always open to connecting with fellow developers, learning from experienced professionals, and exploring internship and collaboration opportunities.</p>
      <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
      <p className="links">
        <a className="ln" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        <a className="ln" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      </p>
      <p className="faint foot">© {new Date().getFullYear()} Nishka Priya</p>
    </Section>
  );
}
