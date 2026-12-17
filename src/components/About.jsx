import { FiDownload, FiAward } from "react-icons/fi";
import { HiOutlineAcademicCap } from "react-icons/hi2";
import { FaLinkedinIn } from "react-icons/fa";
import { about, profile } from "../data/content";
import Reveal from "./Reveal";

export default function About() {
  const [lead, ...rest] = about.paragraphs;
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">
            <span className="num">01</span> About me
          </p>
          <h2 className="section-title">
            Designer's eye, <span className="grad-text">developer's hands.</span>
          </h2>
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-text">
            <p className="lead">{lead}</p>
            {rest.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
            <div className="about-actions">
              <a className="btn btn-primary" href={profile.resume} download>
                <FiDownload /> Download Resume
              </a>
              <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
                <FaLinkedinIn /> LinkedIn Profile
              </a>
            </div>
          </Reveal>

          <div className="facts">
            {about.facts.map((f, i) => (
              <Reveal key={f.label} delay={i * 70} className="card fact">
                <div className="fact-label">{f.label}</div>
                <div className="fact-value">{f.value}</div>
              </Reveal>
            ))}
            <Reveal delay={280} className="card edu">
              <span className="edu-ic">
                <HiOutlineAcademicCap />
              </span>
              <div>
                <h4>{about.education.title}</h4>
                <p>{about.education.place}</p>
                <div className="period">{about.education.period}</div>
              </div>
            </Reveal>
            <Reveal delay={340} className="card edu">
              <span className="edu-ic">
                <FiAward />
              </span>
              <div>
                <h4>{about.certification.title}</h4>
                <p>{about.certification.place}</p>
                <div className="period">{about.certification.period}</div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
