// Safety check that runs before every build (npm run build).
// If content edited from the admin panel is broken, the build stops here,
// GitHub Actions does not deploy, and the live site keeps its previous version.
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const errors = [];
const read = (name) => {
  const file = join("src/content", `${name}.json`);
  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch (e) {
    errors.push(`${file}: cannot be read as JSON (${e.message})`);
    return null;
  }
};
const filled = (v) => (Array.isArray(v) ? v.length > 0 : v !== undefined && v !== null && String(v).trim() !== "");
const need = (obj, keys, where) => {
  for (const k of keys) if (!obj || !filled(obj[k])) errors.push(`${where}: "${k}" is empty`);
};
const list = (obj, key, where) => {
  if (!obj || !Array.isArray(obj[key]) || obj[key].length === 0) {
    errors.push(`${where}: "${key}" needs at least one item`);
    return [];
  }
  return obj[key];
};
const fileExists = (path, where) => {
  if (!filled(path)) return;
  if (/^https?:\/\//.test(path)) return;
  const clean = String(path).replace(/^\/+/, "");
  if (!existsSync(join("public", clean))) errors.push(`${where}: file "${path}" not found in public/`);
};
const url = (v, where) => {
  if (filled(v) && !/^https?:\/\//.test(v)) errors.push(`${where}: "${v}" must start with https://`);
};

const profile = read("profile");
need(profile, ["firstName", "roles", "tagline", "email", "whatsapp", "linkedin", "github", "photo", "resume", "location", "experience"], "Profile");
if (profile) {
  fileExists(profile.photo, "Profile photo");
  fileExists(profile.resume, "Profile resume");
  url(profile.linkedin, "Profile LinkedIn");
  url(profile.github, "Profile GitHub");
  if (filled(profile.email) && !/^\S+@\S+\.\S+$/.test(profile.email)) errors.push(`Profile: email "${profile.email}" looks invalid`);
  if (filled(profile.whatsapp) && String(profile.whatsapp).replace(/\D/g, "").length < 10)
    errors.push(`Profile: WhatsApp number "${profile.whatsapp}" is too short (use country code, e.g. 917276928005)`);
}

list(read("stats"), "stats", "Stats").forEach((s, i) => need(s, ["value", "label"], `Stats #${i + 1}`));

const about = read("about");
list(about, "paragraphs", "About");
list(about, "facts", "About").forEach((f, i) => need(f, ["label", "value"], `About fact #${i + 1}`));
need(about?.education, ["title"], "About education");
need(about?.certification, ["title"], "About certification");

const icons = ["code", "react", "layers", "figma", "file", "spark"];
list(read("services"), "services", "Services").forEach((s, i) => {
  need(s, ["title", "text", "icon"], `Service #${i + 1}`);
  if (filled(s.icon) && !icons.includes(s.icon)) errors.push(`Service #${i + 1}: icon "${s.icon}" is not one of ${icons.join(", ")}`);
});

const skills = read("skills");
list(skills, "groups", "Skills").forEach((g, i) => need(g, ["title", "items"], `Skill group #${i + 1}`));
list(skills, "marquee", "Skills marquee");

list(read("experience"), "jobs", "Experience").forEach((j, i) => {
  need(j, ["role", "company", "period"], `Job #${i + 1}`);
  (j.projects || []).forEach((p, k) => need(p, ["name"], `Job #${i + 1} project #${k + 1}`));
});

list(read("design"), "items", "Design work").forEach((d, i) => need(d, ["title", "count"], `Design item #${i + 1}`));

const categories = ["React", "Tailwind", "HTML/CSS"];
list(read("projects"), "projects", "Projects").forEach((p, i) => {
  const where = `Project #${i + 1} (${p?.title || "no title"})`;
  need(p, ["title", "text", "category", "image", "live"], where);
  fileExists(p.image, where);
  url(p.live, `${where} live link`);
  url(p.code, `${where} code link`);
  if (filled(p.category) && !categories.includes(p.category)) errors.push(`${where}: category must be one of ${categories.join(", ")}`);
});

if (errors.length) {
  console.error("\n✖ Content check failed. The site was NOT built, so the live site stays as it was.\n");
  errors.forEach((e) => console.error("  - " + e));
  console.error("\nFix these in the admin panel (/admin) and save again.\n");
  process.exit(1);
}
console.log("✓ Content check passed");
