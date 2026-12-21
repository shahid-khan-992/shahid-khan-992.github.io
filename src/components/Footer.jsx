import { useEffect, useState } from "react";
import { FiArrowUp, FiMail } from "react-icons/fi";
import { FaWhatsapp, FaLinkedinIn, FaGithub } from "react-icons/fa";
import { profile, whatsappLink } from "../data/content";

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="footer">
        <div className="container footer-inner">
          <a href="#home" className="logo">
            <span className="logo-mark">SA</span>
            <span>{profile.name}</span>
          </a>
          <p>
            © {new Date().getFullYear()} {profile.name} · Designed &amp; built with React, AI-assisted with Claude Code.
          </p>
          <div className="footer-social">
            <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Email">
              <FiMail />
            </a>
          </div>
        </div>
      </footer>

      <a className="wa-float" href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <FaWhatsapp />
      </a>
      <button
        className={`to-top ${showTop ? "show" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
      >
        <FiArrowUp />
      </button>
    </>
  );
}
