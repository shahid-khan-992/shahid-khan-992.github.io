import { useEffect, useState } from "react";
import { FiMoon, FiSun, FiMenu, FiX, FiDownload, FiArrowUpRight } from "react-icons/fi";
import { navLinks, profile } from "../data/content";

export default function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the link of the section currently in view.
  useEffect(() => {
    const sections = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Lock page scroll while the mobile menu is open; close it with Escape.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isDark = theme === "dark";

  return (
    <>
      <header className={`nav ${scrolled || open ? "scrolled" : ""}`}>
        <nav className="container nav-inner" aria-label="Main">
          <a href="#home" className="logo" onClick={() => setOpen(false)} aria-label="Shahid Ayyub – home">
            <span className="logo-mark">SA</span>
            <span>
              Shahid<span className="grad-text">.</span>
            </span>
          </a>

          <ul className="nav-links">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className={active === l.id ? "active" : ""}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <button
              className="icon-btn theme-toggle"
              onClick={onToggleTheme}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              title={isDark ? "Light theme" : "Dark theme"}
            >
              {isDark ? <FiSun /> : <FiMoon />}
            </button>
            <a className="btn btn-primary btn-sm resume-btn" href={profile.resume} download>
              <FiDownload /> Resume
            </a>
            <button
              className="icon-btn menu-btn"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </nav>
      </header>

      <div id="mobile-menu" className={`mobile-menu ${open ? "open" : ""}`} aria-hidden={!open}>
        {navLinks.map((l, i) => (
          <a key={l.id} href={`#${l.id}`} className="link" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            {l.label}
            <span>0{i + 1}</span>
          </a>
        ))}
        <a className="btn btn-primary" href={profile.resume} download tabIndex={open ? 0 : -1}>
          <FiDownload /> Download Resume
        </a>
        <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
          LinkedIn <FiArrowUpRight />
        </a>
      </div>
    </>
  );
}
