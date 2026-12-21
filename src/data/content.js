// Site content is stored as JSON in src/content/ and edited from the admin panel (/admin).
// This file only reads those files and shapes the data for the components.
import profileData from "../content/profile.json";
import statsData from "../content/stats.json";
import aboutData from "../content/about.json";
import servicesData from "../content/services.json";
import skillsData from "../content/skills.json";
import experienceData from "../content/experience.json";
import designData from "../content/design.json";
import projectsData from "../content/projects.json";

// "/profile.jpg" and "profile.jpg" both point to the site root.
const asset = (path = "") => path.replace(/^\/+/, "");

export const profile = {
  ...profileData,
  name: `${profileData.firstName} ${profileData.lastName}`.trim(),
  photo: asset(profileData.photo),
  resume: asset(profileData.resume),
  whatsapp: String(profileData.whatsapp).replace(/\D/g, ""),
};

export const whatsappLink = (text = `Hi ${profile.firstName}, I saw your portfolio and would like to connect.`) =>
  `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`;

export const stats = statsData.stats;
export const about = aboutData;
export const services = servicesData.services;
export const skillGroups = skillsData.groups;
export const marquee = skillsData.marquee;
export const experience = experienceData.jobs;
export const designWork = designData.items;
export const projects = projectsData.projects.map((p) => ({ ...p, image: asset(p.image) }));

export const navLinks = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
