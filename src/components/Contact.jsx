import { useState } from "react";
import { FiMail, FiMapPin, FiArrowUpRight, FiSend } from "react-icons/fi";
import { FaWhatsapp, FaLinkedinIn, FaGithub } from "react-icons/fa";
import { profile, whatsappLink } from "../data/content";
import Reveal from "./Reveal";

const items = [
  { cls: "ic-mail", icon: FiMail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { cls: "ic-wa", icon: FaWhatsapp, label: "WhatsApp", value: profile.phone, href: whatsappLink(), external: true },
  { cls: "ic-in", icon: FaLinkedinIn, label: "LinkedIn", value: profile.name, href: profile.linkedin, external: true },
  { cls: "ic-gh", icon: FaGithub, label: "GitHub", value: profile.github.replace(/^https?:\/\/(www\.)?github\.com\//, "").replace(/\/$/, ""), href: profile.github, external: true },
  { cls: "ic-loc", icon: FiMapPin, label: "Location", value: profile.location },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const compose = () => {
    if (!form.name.trim() || !form.message.trim()) {
      setError("Please add your name and a message.");
      return null;
    }
    setError("");
    return `Hi Shahid, I'm ${form.name.trim()}${form.email.trim() ? ` (${form.email.trim()})` : ""}.\n\n${form.message.trim()}`;
  };

  // No backend: the form opens WhatsApp or the visitor's email app with the message filled in.
  const sendWhatsApp = () => {
    const text = compose();
    if (text) window.open(whatsappLink(text), "_blank", "noopener");
  };
  const sendEmail = (e) => {
    e.preventDefault();
    const text = compose();
    if (text)
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
        `Portfolio enquiry from ${form.name.trim()}`
      )}&body=${encodeURIComponent(text)}`;
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <Reveal className="contact-wrap">
          <div className="contact-grid">
            <div>
              <p className="eyebrow">
                <span className="num">06</span> Contact
              </p>
              <h2 className="contact-title">
                Let's build something <span className="grad-text">great together.</span>
              </h2>
              <p className="contact-intro">
                Hiring for a UI / Front-End role or need a Figma design turned into a pixel-perfect website? I'd love to hear from you.
              </p>

              <div className="contact-list">
                {items.map(({ cls, icon: Icon, label, value, href, external }) => {
                  const inner = (
                    <>
                      <span className={`ic ${cls}`}>
                        <Icon />
                      </span>
                      <span>
                        <small>{label}</small>
                        <strong>{value}</strong>
                      </span>
                      {href && <FiArrowUpRight className="arrow" />}
                    </>
                  );
                  return href ? (
                    <a
                      key={label}
                      className="contact-item"
                      href={href}
                      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div key={label} className="contact-item">
                      {inner}
                    </div>
                  );
                })}
              </div>
            </div>

            <form className="form" onSubmit={sendEmail} noValidate>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="name">Your name</label>
                  <input id="name" name="name" value={form.name} onChange={update} placeholder="John Doe" autoComplete="name" />
                </div>
                <div className="field">
                  <label htmlFor="email">Your email (optional)</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={update}
                    placeholder="you@company.com"
                    autoComplete="email"
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={update}
                  placeholder="Tell me about the role or project…"
                />
              </div>
              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
              <div className="form-actions">
                <button type="button" className="btn btn-whatsapp" onClick={sendWhatsApp}>
                  <FaWhatsapp /> Send on WhatsApp
                </button>
                <button type="submit" className="btn btn-primary">
                  <FiSend /> Send by Email
                </button>
              </div>
              <p className="form-note">Opens WhatsApp or your email app with your message ready to send.</p>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
