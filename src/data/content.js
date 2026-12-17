// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Shahid Ayyub",
  firstName: "Shahid",
  roles: ["UI Developer", "Front-End Web Designer", "Figma → React Specialist", "UI/UX Designer"],
  tagline:
    "I turn Figma designs into responsive, pixel-perfect web interfaces with clean CSS architecture, multi-theme UI and React.js.",
  location: "Nashik, Maharashtra, India",
  email: "shahidayyubkn@gmail.com",
  phone: "+91 72769 28005",
  whatsapp: "917276928005",
  linkedin: "https://www.linkedin.com/in/shahid-khan-2a4203446",
  github: "https://github.com/shahid-khan-992",
  resume: "Shahid-Ayyub-UI-Developer-Resume.pdf",
  photo: "profile.jpg",
  experience: "2.5+",
};

export const whatsappLink = (text = "Hi Shahid, I saw your portfolio and would like to connect.") =>
  `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`;

export const stats = [
  { value: "2.5+", label: "Years of experience" },
  { value: "260+", label: "Figma screens designed" },
  { value: "15+", label: "Company projects" },
  { value: "12", label: "Live personal projects" },
];

export const about = {
  paragraphs: [
    "I'm a UI Developer and Front-End Web Designer from Nashik with 2.5 years of experience turning Figma designs into responsive, pixel-perfect web interfaces using HTML5, CSS3, SCSS, Tailwind CSS, Bootstrap, Ant Design and React.js.",
    "I care about structure as much as looks: component-wise CSS architecture, CSS variables, dark/light and multi-colour themes, and UI that stays consistent on live products. Beyond code, I design in Figma (wireframes to full UI), build HTML/CSS PDF layouts and emailers, and create HTML5 banners in Google Web Designer.",
    "I use AI-assisted development (Claude Code) to ship faster: quicker UI implementation, debugging, cross-theme testing and CSS refactoring.",
  ],
  facts: [
    { label: "Based in", value: "Nashik, Maharashtra" },
    { label: "Currently", value: "UI Developer @ Maxdigi Solutions" },
    { label: "Experience", value: "2.5+ years" },
    { label: "Status", value: "Open to opportunities" },
  ],
  education: {
    title: "Bachelor of Commerce (B.Com)",
    place: "Brahma Valley College, Nashik – Savitribai Phule Pune University",
    period: "2021 – 2022",
  },
  certification: {
    title: "Front-End Web Development Course in React.js",
    place: "Code Empower Academy",
    period: "May 2023 – Jun 2024",
  },
};

export const services = [
  {
    icon: "code",
    title: "Figma → Pixel-Perfect UI",
    text: "Responsive HTML/CSS and React interfaces built faithfully from Figma and approved designs, across mobile, tablet and desktop.",
  },
  {
    icon: "react",
    title: "React.js Front-End",
    text: "Component-based React UI with reusable components, state, conditional rendering, React Router and API integration.",
  },
  {
    icon: "layers",
    title: "CSS Architecture & Themes",
    text: "Structured, component-wise CSS/SCSS with CSS variables, dark/light and multi-colour themes, and compact/normal modes.",
  },
  {
    icon: "figma",
    title: "UI/UX Design & Wireframing",
    text: "End-to-end Figma design: requirement study, wireframes and component-based screens for web, admin CMS and mobile apps.",
  },
  {
    icon: "file",
    title: "PDF & Emailer Development",
    text: "HTML/CSS invoice and report PDFs using HTML tables and Ant Design, plus table-based HTML emailers that render everywhere.",
  },
  {
    icon: "spark",
    title: "HTML5 Banners & Creatives",
    text: "HTML5 ads, GIF and interactive animations in Google Web Designer, and social media creatives in Canva.",
  },
];

export const skillGroups = [
  {
    title: "Front-End",
    items: ["HTML5", "CSS3", "SCSS", "JavaScript", "React.js", "Tailwind CSS", "Bootstrap", "Ant Design", "React Native (Basic)"],
  },
  {
    title: "React & App Dev",
    items: ["Components", "Reusable UI", "State management", "Conditional rendering", "React Router", "API integration", "Context API"],
  },
  {
    title: "UI Development",
    items: ["Responsive design", "Pixel-perfect UI", "Figma → HTML", "Figma → React", "CSS architecture", "Multi-theme UI", "Live UI fixes"],
  },
  {
    title: "Design",
    items: ["Figma", "Wireframing", "Component-based design", "Photoshop", "Illustrator", "Canva"],
  },
  {
    title: "Tools & Libraries",
    items: ["Git", "GitHub", "Swiper.js", "AOS", "Google Web Designer", "XAMPP", "FileZilla", "Vite"],
  },
  {
    title: "AI",
    items: ["Claude Code", "AI-assisted development", "Debugging", "Code refactoring"],
  },
];

export const marquee = [
  "HTML5", "CSS3", "SCSS", "JavaScript", "React.js", "Tailwind CSS", "Bootstrap", "Ant Design",
  "Figma", "Photoshop", "Illustrator", "Git", "Swiper.js", "Google Web Designer", "Claude Code",
];

export const experience = [
  {
    role: "UI Developer / Front-End Web Designer",
    company: "Maxdigi Solutions Pvt. Ltd.",
    period: "26 May 2025 – Present",
    location: "Nashik, Maharashtra",
    current: true,
    summary:
      "Building and redesigning large-scale web apps, CMS dashboards and websites from Figma, plus Figma UI design, PDF layouts, emailers and HTML5 banners.",
    projects: [
      {
        name: "Z-Flow Web Application",
        stack: ["React.js", "CSS", "CSS variables"],
        points: [
          "Rebuilt the large-scale app with a structured, component-wise CSS architecture and dark/light themes via CSS variables.",
          "Built component-based React UI with conditional rendering, state-driven modals and condition-based classes; ongoing fixes on the live app.",
        ],
      },
      {
        name: "TNG – CMS & Dashboard",
        stack: ["HTML", "CSS", "JavaScript"],
        points: ["Redesigned the CMS application and dashboard from Figma to HTML/CSS while keeping the existing CSS structure and theme consistent."],
      },
      {
        name: "MXPRM Office Management",
        stack: ["HTML", "CSS", "JavaScript"],
        points: [
          "Fixed UI bugs across attendance, salary, leave and timesheet modules.",
          "Resolved theme issues across 5 colour themes and Normal/Compact modes; added mobile-responsive UI.",
        ],
      },
      {
        name: "Reeborn (RMS) Store Management",
        stack: ["React.js", "Ant Design", "Tailwind CSS"],
        points: [
          "Designed and developed 5–6 tablet-responsive screens and improved components across the app.",
          "Built 4–5 HTML/CSS PDFs (Invoice, Advance Payment, Payment Collection) with HTML tables and Ant Design.",
        ],
      },
      {
        name: "Survey Desktop Application",
        stack: ["React.js", "CSS"],
        points: ["Custom survey progress bar, updated chart interfaces and 10–12 page PDF reports (new and modified)."],
      },
      {
        name: "Websites, Landing Pages & WAP",
        stack: ["HTML", "CSS", "JavaScript"],
        points: [
          "8-page corporate website with a JavaScript mobile menu, and the 4-section Fanatic landing page with a contact modal.",
          "Guidpick WAP: 9–10 screens redesigned from Figma with fixed-width mobile/desktop layouts.",
        ],
      },
      {
        name: "Emailers, HTML5 Banners & Social",
        stack: ["HTML emailers", "Google Web Designer", "Canva"],
        points: [
          "Table-based HTML/CSS emailers (Tyre Trend / Motor Trend).",
          "HTML5 ads, banners, GIF and interactive animations; 10–12 festival social media creatives.",
        ],
      },
    ],
  },
  {
    role: "UI Developer / Web Designer",
    company: "Infomanav",
    period: "1 Aug 2024 – 24 May 2025",
    location: "Nashik, Maharashtra",
    current: false,
    summary: "React.js UI for fintech and capital-market products: landing pages, dashboards and trading web apps.",
    projects: [
      {
        name: "Stolity Pre-Login Webpage",
        stack: ["React.js", "React Router", "AOS"],
        points: ["Responsive React pre-login page with React Router navigation, AOS animations and dynamic map()-rendered cards."],
      },
      {
        name: "Propstack",
        stack: ["HTML", "CSS", "JavaScript"],
        points: ["Responsive capital market landing page, after-login UI and modal interfaces."],
      },
      {
        name: "Nova Webapp",
        stack: ["React.js", "Charts"],
        points: ["Dashboard UI with 15 interactive charts, reusable components and dashboard animations."],
      },
      {
        name: "Five Paisa Webapp",
        stack: ["React.js", "localStorage"],
        points: ["Drag-and-drop and show/hide table columns with localStorage persistence and dynamic stock-performance styling."],
      },
    ],
  },
];

export const designWork = [
  {
    title: "Cricket Auction App",
    count: "40+",
    unit: "screens",
    text: "End-to-end Figma design for an auction / Dream11-style app: requirement study, wireframes, desktop admin wireframes and a full liquid-theme UI.",
    tags: ["UI Design", "Wireframing", "Liquid theme"],
  },
  {
    title: "Padel Park CMS Admin",
    count: "200+",
    unit: "screens",
    text: "Component-based admin screens covering inventory, warehouse, e-commerce, ERP/Tally, billing, import/export and vendor onboarding.",
    tags: ["Admin CMS", "Design system", "Workflows"],
  },
  {
    title: "Reeborn Auction App",
    count: "11",
    unit: "screens",
    text: "Application screens designed as part of the overall auction product experience.",
    tags: ["Mobile UI", "Figma"],
  },
  {
    title: "Z-Flow HRMS Mobile",
    count: "10–12",
    unit: "wireframes",
    text: "Component-based mobile wireframes for the assigned HRMS flow.",
    tags: ["Mobile", "Wireframing"],
  },
];

const live = (repo) => `https://shahid-khan-992.github.io/${repo}/`;
const code = (repo) => `https://github.com/shahid-khan-992/${repo}`;

export const projects = [
  {
    repo: "connectly-social-network",
    title: "Connectly – Social Network",
    text: "Social networking app with feed, profiles, friends, group chats, notifications and dark mode.",
    tags: ["React", "React Router", "Vite"],
    category: "React",
    featured: true,
  },
  {
    repo: "Ecommerce-website-React",
    title: "E-commerce Store",
    text: "Clothing store with category filters, search, cart with totals, wishlist and order confirmation.",
    tags: ["React", "Tailwind CSS"],
    category: "React",
    featured: true,
  },
  {
    repo: "Grocify-Website",
    title: "Grocify – Grocery Store",
    text: "Grocery website with categories, product listings, discounts, Swiper testimonials and routed category pages.",
    tags: ["React", "Tailwind CSS", "Swiper"],
    category: "React",
    featured: true,
  },
  {
    repo: "Dashboard-React",
    title: "Taxi Driver Dashboard",
    text: "Dark-theme dashboard with stat cards, Recharts earnings chart, transfers list and collapsible sidebar.",
    tags: ["React", "Recharts"],
    category: "React",
    featured: true,
  },
  {
    repo: "Login-Signup-React",
    title: "Login & Signup Flow",
    text: "Sign up, log in, forgot/reset password and protected routes using MockAPI and localStorage.",
    tags: ["React", "React Router", "MockAPI"],
    category: "React",
  },
  {
    repo: "Todo-Operation-React",
    title: "CRUD Operations",
    text: "Form submit (POST), table listing (GET) and delete (DELETE) through MockAPI, with toasts.",
    tags: ["React", "REST API"],
    category: "React",
  },
  {
    repo: "React-Portfolio-Website",
    title: "React Portfolio",
    text: "Portfolio with services, projects, education, pricing plans and a testimonial slider.",
    tags: ["React", "React Slick"],
    category: "React",
  },
  {
    repo: "Add-Cart-React",
    title: "Add to Cart",
    text: "Product grid with duplicate-safe add to cart, live cart count and a slide-in cart sidebar.",
    tags: ["React", "CSS"],
    category: "React",
  },
  {
    repo: "Context-Api-React",
    title: "Context API Product List",
    text: "Global state with the React Context API: shared data and delete without prop drilling.",
    tags: ["React", "Context API"],
    category: "React",
  },
  {
    repo: "Backery-Website",
    title: "Food Delivery Website",
    text: "Menu loaded from JSON, add-to-cart sidebar with totals, Swiper testimonials and mobile menu.",
    tags: ["HTML", "CSS", "JavaScript"],
    category: "HTML/CSS",
  },
  {
    repo: "Tailwind-Portfolio",
    title: "Tailwind Portfolio",
    text: "Responsive portfolio with about, services, works gallery, blog and contact sections.",
    tags: ["HTML", "Tailwind CSS"],
    category: "Tailwind",
  },
  {
    repo: "Tailwind-Portfolio-Mini",
    title: "Portfolio Landing Page",
    text: "Single-page personal portfolio built with HTML and Tailwind CSS.",
    tags: ["HTML", "Tailwind CSS"],
    category: "Tailwind",
  },
].map((p) => ({ ...p, live: live(p.repo), code: code(p.repo), image: `projects/${p.repo}.jpg` }));

export const navLinks = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
