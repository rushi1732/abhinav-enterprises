# Abhinav Enterprises — Corporate Infrastructure Website

Modern, full-width responsive corporate web application for **Abhinav Enterprises** (Civil Construction & Infrastructure EPC), built with React, Vite, Tailwind CSS v4, React Router, Lucide Icons, GSAP, Lenis, and Motion.

## Pages Included
- **Home** (`/`) — Full-bleed Concord-inspired hero with 4-facet infrastructure collage, golden structural bar, client partner slots, stats, services overview, featured projects, expertise, and testimonials
- **About Us** (`/about`)
- **Our Expertise** (`/expertise`)
- **Our Services** (`/services`) — All 12 core civil & infrastructure services
- **Our Projects** (`/projects` & `/projects/:slug`) — Category & status filtering (`Completed` / `Ongoing`) with dedicated detail pages
- **Our Clients** (`/clients`)
- **Certifications** (`/certifications`)
- **Career** (`/career`) — Role listings & validated application form
- **Contact Us** (`/contact`) — Validated inquiry form, Google Maps embed, and WhatsApp integration
- **404 Page** (`*`)

## Quick Start

```bash
npm install
npm run dev
```

### Build & Lint

```bash
npm run lint
npm run build
```

## Customization & Data Sources
- **Company Contact, Map, Clients, Stats, Certifications, Testimonials, Careers**: Edit `src/data/siteData.js`
- **Services (12 Divisions)**: Edit `src/data/services.js`
- **Projects Portfolio**: Edit `src/data/projects.js`
- **Form Submission Endpoint**: Copy `.env.example` to `.env` and set `VITE_CONTACT_FORM_ENDPOINT` or `VITE_WEB3FORMS_ACCESS_KEY`.
