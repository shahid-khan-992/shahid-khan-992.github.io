import { skillGroups } from "../data/content";
import Reveal, { spotlight } from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">
            <span className="num">03</span> Skills
          </p>
          <h2 className="section-title">
            The <span className="grad-text">toolkit</span> I work with
          </h2>
          <p className="section-sub">Front-end, design and tooling I use every day on real projects.</p>
        </Reveal>

        <div className="skills-grid">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={(i % 3) * 90} className="card spot skill-card" onMouseMove={spotlight}>
              <h3>
                <span className="dot" />
                {g.title}
              </h3>
              <div className="chips">
                {g.items.map((s) => (
                  <span className="skill-chip" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
