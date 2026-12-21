import { useEffect, useState } from "react";
import { FiDownload, FiArrowRight, FiMail } from "react-icons/fi";
import { FaWhatsapp, FaLinkedinIn, FaGithub, FaFigma, FaReact } from "react-icons/fa";
import { HiOutlineSparkles } from "react-icons/hi2";
import { profile, stats, marquee, whatsappLink } from "../data/content";
import Reveal from "./Reveal";

// Types each role out, pauses, deletes it, then moves to the next.
function useTyping(words, { type = 70, erase = 35, hold = 1600 } = {}) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setText(words[0]);
      return;
    }
    const word = words[i % words.length];
    let t;
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), hold);
    else if (deleting && text === "") {
      setDeleting(false);
      setI((n) => n + 1);
    } else
      t = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? erase : type
      );
    return () => clearTimeout(t);
  }, [text, deleting, i, words, type, erase, hold]);

  return text;
}

export default function Hero() {
  const role = useTyping(profile.roles);

  return (
    <section id="home" className="hero">
      <div className="hero-bg" />
      <div className="blob blob-1" />
      <div className="blob blob-2" />

      <div className="container">
        <div className="hero-grid">
          <div>
            <Reveal className="status-pill">
              <span className="status-dot" /> {profile.status}
            </Reveal>
            <Reveal delay={80}>
              <p className="hero-hello">Hi, I'm 👋</p>
              <h1>
                {profile.firstName} <span className="grad-text">{profile.lastName}</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="hero-role" aria-label={profile.roles.join(", ")}>
                <span aria-hidden="true">
                  {role}
                  <span className="caret" />
                </span>
              </p>
              <p className="hero-text">
                {profile.tagline} Based in {profile.location.split(",")[0]} with <strong>{profile.experience} years</strong> of experience.
              </p>
            </Reveal>
            <Reveal delay={240} className="hero-cta">
              <a className="btn btn-primary" href={profile.resume} download>
                <FiDownload /> Download Resume
              </a>
              <a className="btn btn-whatsapp" href={whatsappLink()} target="_blank" rel="noreferrer">
                <FaWhatsapp /> WhatsApp Me
              </a>
              <a className="btn btn-ghost" href="#projects">
                View Work <FiArrowRight />
              </a>
            </Reveal>
            <Reveal delay={320} className="hero-social">
              <span>Find me on</span>
              <span className="line" />
              <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>
              <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <FaGithub />
              </a>
              <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Email">
                <FiMail />
              </a>
            </Reveal>
          </div>

          <Reveal delay={200} className="hero-visual">
            <div className="photo-frame">
              <img src={profile.photo} alt={profile.name} width="760" height="760" fetchPriority="high" />
            </div>
            <div className="float-card fc-1">
              <span className="ic" style={{ background: "linear-gradient(135deg,#f24e1e,#a259ff)" }}>
                <FaFigma />
              </span>
              <span>
                Figma → Code
                <small>Pixel-perfect UI</small>
              </span>
            </div>
            <div className="float-card fc-2">
              <span className="ic" style={{ background: "#087ea4" }}>
                <FaReact />
              </span>
              <span>
                React.js
                <small>Component-based UI</small>
              </span>
            </div>
            <div className="float-card fc-3">
              <span className="ic" style={{ background: "linear-gradient(135deg,#7c5cff,#22d3ee)" }}>
                <HiOutlineSparkles />
              </span>
              <span>
                {profile.experience} Years
                <small>Experience</small>
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120} className="stats">
          <div className="stats-grid">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <div className="stat-value grad-text">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...marquee, ...marquee].map((m, i) => (
              <span className="marquee-item" key={i}>
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
