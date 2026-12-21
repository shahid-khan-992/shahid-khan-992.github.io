import { useMemo, useState } from "react";
import { FiExternalLink, FiGithub, FiArrowUpRight } from "react-icons/fi";
import { projects, profile } from "../data/content";
import Reveal from "./Reveal";

const FILTERS = ["All", "React", "Tailwind", "HTML/CSS"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const counts = useMemo(
    () => Object.fromEntries(FILTERS.map((f) => [f, f === "All" ? projects.length : projects.filter((p) => p.category === f).length])),
    []
  );
  const list = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal className="section-head center">
          <p className="eyebrow">
            <span className="num">05</span> Projects
          </p>
          <h2 className="section-title">
            Personal <span className="grad-text">projects</span>, all live
          </h2>
          <p className="section-sub">Every project is deployed. Open the live demo or read the code on GitHub.</p>
        </Reveal>

        <div className="filters" role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              className={`filter ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f}
              <span className="count">{counts[f]}</span>
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {list.map((p, i) => (
            <Reveal key={`${filter}-${p.title}`} delay={(i % 3) * 80} as="article" className="card project">
              <div className="project-media">
                <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" width="900" height="546" />
                {p.featured && <span className="featured-tag">Featured</span>}
                <div className="project-overlay">
                  <a className="btn btn-ghost btn-sm" href={p.live} target="_blank" rel="noreferrer" tabIndex={-1}>
                    <FiExternalLink /> Live demo
                  </a>
                </div>
              </div>
              <div className="project-body">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div className="chips">
                  {p.tags.map((t) => (
                    <span className="chip" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={p.live} target="_blank" rel="noreferrer">
                    <FiExternalLink /> Live demo
                  </a>
                  <a href={p.code} target="_blank" rel="noreferrer">
                    <FiGithub /> Code
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="projects-more">
          <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
            <FiGithub /> More on GitHub <FiArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
