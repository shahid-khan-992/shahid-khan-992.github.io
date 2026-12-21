# Shahid Ayyub – Portfolio

> 🤖 This portfolio was designed and built with the help of **Claude AI (Anthropic)** using Claude Code.

Personal portfolio of **Shahid Ayyub**, UI Developer and Front-End Web Designer from Nashik, India.

[![Live Site](https://img.shields.io/badge/Live%20Site-shahid--khan--992.github.io-7C5CFF?style=for-the-badge&logo=githubpages&logoColor=white)](https://shahid-khan-992.github.io/)

## ✨ Features

- Dark and light theme, remembered between visits (follows the system theme on the first visit)
- Fully responsive: mobile, tablet and desktop
- Sections: hero, stats, about, services, skills, experience (with company projects), Figma design work, projects, contact
- **Resume download** button (PDF)
- Clickable **email**, **WhatsApp** and **LinkedIn** links, plus a floating WhatsApp button
- Contact form that opens WhatsApp or the visitor's email app with the message filled in (no backend needed)
- Project filter (React / Tailwind / HTML-CSS) with live demo and code links
- Scroll-reveal animations, typing effect and hover spotlight that respect "reduce motion"
- SEO and social-share meta tags

## 🛠️ Tech stack

React 19 · Vite · plain CSS (CSS variables for theming) · React Icons · GitHub Pages + GitHub Actions

## 🚀 Run locally

```bash
npm install
npm run dev
```

## ✏️ Update the content

**From any device (phone too):** open **https://shahid-khan-992.github.io/admin/**, choose **Sign In Using Access Token**, paste a GitHub token, edit and press **Save**. The site updates in 1–2 minutes.

- The token needs **Contents: Read and write** on this repository only (GitHub → Settings → Developer settings → Fine-grained tokens).
- Content lives in [`src/content/*.json`](src/content). You can also edit those files directly on github.com.
- **Safety:** every build first runs `scripts/validate-content.mjs`. If something is missing or broken, the deploy stops and the live site keeps its previous version. See the error in the repo's **Actions** tab.
- The admin is [Sveltia CMS](https://github.com/sveltia/sveltia-cms) (MIT), self-hosted in `public/admin/cms`.
- **Resume:** edit `resume-source/resume.html`, then run `npm run resume` to rebuild `public/Shahid-Ayyub-UI-Developer-Resume.pdf` (needs Google Chrome or Edge). You can also drop your own PDF in with the same file name.

## 🌐 Deploy

Every push to `main` builds the site and deploys it to GitHub Pages automatically (`.github/workflows/deploy.yml`).

## 👤 Contact

**Shahid Ayyub** · [LinkedIn](https://www.linkedin.com/in/shahid-khan-843baa317) · [GitHub](https://github.com/shahid-khan-992) · shahidayyubkn@gmail.com
