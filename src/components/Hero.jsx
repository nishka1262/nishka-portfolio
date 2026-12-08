import { profile } from "../data/content.js";

export default function Hero() {
  return (
    <section className="hero wrap">
      <dl className="meta">
        {profile.meta.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
      </dl>
      <div className="hero-main">
        <h1><span className="sr">Nishka Priya: </span>{profile.headline}</h1>
        <p className="lead">{profile.intro}</p>
        <p className="links">
          <a className="ln" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="ln" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="ln" href={`mailto:${profile.email}`}>Email</a>
        </p>
      </div>
    </section>
  );
}
