import { FiCalendar, FiMapPin } from "react-icons/fi";
import { experience, designWork } from "../data/content";
import Reveal, { spotlight } from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">
            <span className="num">04</span> Experience
          </p>
          <h2 className="section-title">
            Where I've <span className="grad-text">worked</span> &amp; what I built
          </h2>
          <p className="section-sub">Real products for real clients: web apps, CMS dashboards, fintech UIs and websites.</p>
        </Reveal>

        <div className="timeline">
          {experience.map((job) => (
            <Reveal key={job.company} className="card job">
              <div className="job-side">
                <span className={`job-badge ${job.current ? "now" : ""}`}>{job.current ? "Current" : "Previous"}</span>
                <h3 className="job-company">{job.company}</h3>
                <p className="job-role">{job.role}</p>
                <div className="job-meta">
                  <span>
                    <FiCalendar /> {job.period}
                  </span>
                  <span>
                    <FiMapPin /> {job.location}
                  </span>
                </div>
                <p className="job-summary">{job.summary}</p>
              </div>

              <div className="job-projects">
                {job.projects.map((p) => (
                  <article className="jp" key={p.name}>
                    <h4>{p.name}</h4>
                    <div className="jp-stack">
                      {p.stack.map((s) => (
                        <span key={s}>{s}</span>
                      ))}
                    </div>
                    <ul>
                      {p.points.map((pt) => (
                        <li key={pt.slice(0, 24)}>{pt}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <div className="design-grid">
          <Reveal className="design-head">
            <h3>
              Figma <span className="grad-text">UI/UX design</span> work
            </h3>
            <p>260+ component-based screens and wireframes designed end to end, from requirement study to final UI.</p>
          </Reveal>
          <div className="design-cards">
            {designWork.map((d, i) => (
              <Reveal key={d.title} delay={i * 80} className="card spot design-card" onMouseMove={spotlight}>
                <div className="design-count grad-text">{d.count}</div>
                <div className="design-unit">{d.unit}</div>
                <h4>{d.title}</h4>
                <p>{d.text}</p>
                <div className="chips">
                  {d.tags.map((t) => (
                    <span className="chip" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
