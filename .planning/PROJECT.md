# Abhinav Enterprises Corporate Website

## What This Is

A production-ready, multi-page corporate website for **Abhinav Enterprises**, a Civil Construction and Infrastructure EPC company. Designed with an architectural white, deep forest green, and golden yellow visual identity inspired by modern enterprise infrastructure leaders (Concord Construction reference + L&T EPC stature), it presents all 12 core services, an editable filterable project portfolio with detail pages, company capabilities, certifications, careers, and an accessible inquiry/contact workflow.

## Core Value

Deliver an authoritative, ultra-fast, responsive corporate web presence that converts infrastructure clients, public-private tender inquiries, and engineering talent with zero fabricated claims—using transparent, code-editable placeholders wherever verified company figures are awaiting client supply.

## Requirements

### Validated

(None yet — initial greenfield build)

### Active

- [ ] **BRAND-01**: White (`#FFFFFF`), warm alabaster (`#F7F8F5`), deep forest green (`#163828`), and golden yellow (`#D4A92A`) design system with bespoke SVG emblem and `Plus Jakarta Sans` + `Inter` typography
- [ ] **NAV-01**: Responsive single-tree accessible navigation bar (`Home`, `Company`, `Expertise`, `Projects`, `Career`, `Contact Us`) with desktop popovers/dropdowns, mobile swipeable/accessible drawer, and consistent footer
- [ ] **HOME-01**: Flagship homepage with Concord-inspired diagonal faceted hero collage, headline `"Building Tomorrow Through Excellence in Construction & Infrastructure"`, client logo placeholder strip, company stats placeholders, About intro, Services overview, Featured Projects, Why Choose Us, Expertise, Testimonial placeholders, CTA, and golden structural bar
- [ ] **PAGES-01**: Full implementation of all 9 requested pages (`Home`, `About Us`, `Our Expertise`, `Our Services`, `Our Projects`, `Our Clients`, `Certifications`, `Career`, `Contact Us`) plus individual Project Detail pages and a 404 page
- [ ] **SERV-01**: All 12 civil construction and infrastructure services detailed with scope, deliverables, and direct enquiry links
- [ ] **PORT-01**: Filterable project portfolio (`All`, category filters, `Completed` / `Ongoing` labels) backed by a single editable `src/data/projects.js` module and individual `/projects/:slug` detail pages
- [ ] **FEAT-01**: Smooth scrolling (`Lenis` + `GSAP ScrollTrigger` synced), `Motion` page/tab transitions, WhatsApp floating button, Google Maps embed, SEO per-route metadata + JSON-LD, and accessible form validation + submission service
- [ ] **AUTH-01**: Strict zero-fabrication policy — transparent placeholders for client logos, certifications, project stats, and testimonials; zero admin/dashboard/login routes

### Out of Scope

- Admin panel or CMS dashboard — explicitly forbidden by project brief
- User login, registration, or authentication flows — explicitly forbidden by project brief
- Fabricated client trademarks, fake ISO certificate numbers, or invented awards — replaced with clearly marked editable placeholders

## Context

- Tech stack: React 19 (JavaScript `.jsx`/`.js`), Vite 8, Tailwind CSS v4, React Router DOM, Lucide Icons, GSAP + `@gsap/react`, Lenis, Motion for React.
- Design reference: Uploaded Concord Construction screenshot (`#FFFFFF` + `#D4A92A` gold + `#163828` forest green + diagonal geometric sliced photo collage + bottom golden structural strip).
- Target quality: International EPC standard (L&T caliber), 60fps GPU-composited animations, full WCAG AA accessibility, `prefers-reduced-motion` support, responsive across `320px`–`1920px`.

## Constraints

- **Language**: Standard JavaScript (`.jsx` / `.js`) with React and Tailwind CSS per explicit user requirement
- **No Fake Data**: All unprovided corporate stats, client logos, certifications, and testimonials must use clean editable placeholders
- **Performance & A11y**: High LCP (`fetchpriority="high"` on hero images), zero CLS, zero horizontal overflow, native accessible controls

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Vite + React + Tailwind v4 + React Router (JS) | Matches explicit user stack (`React.js`, `Tailwind CSS`, `JavaScript`) with instant build and clean multi-route SPA | — Pending |
| Bespoke generated WebP/JPG photography in `public/images/` | Eliminates broken external stock URLs and guarantees cohesive golden-hour architectural tone across all 12 assets | — Pending |
| Single `src/data/` config modules (`siteData.js`, `services.js`, `projects.js`) | Keeps all placeholders, projects, client slots, and form endpoints easily editable in source code | — Pending |
| Configurable Formspree / Web3Forms + Preview fallback in `formSubmission.js` | Provides genuine `fetch` integration when endpoint env/config is supplied and safe verifiable preview behavior out-of-the-box | — Pending |

---
*Last updated: 2026-12-05 after project initialization*
