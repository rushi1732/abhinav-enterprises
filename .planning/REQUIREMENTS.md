# Requirements: Abhinav Enterprises Website

**Defined:** 2026-12-05
**Core Value:** Authoritative, fast, authentic corporate EPC web experience in white, golden yellow, and deep forest green with zero fabricated data.

## v1 Requirements

### Brand & Visual System
- [ ] **BRAND-01**: Implement color tokens (`#FFFFFF`, `#F7F8F5`, `#163828`, `#D4A92A`, `#111C17`) and responsive `clamp()` typography (`Plus Jakarta Sans`, `Inter`)
- [ ] **BRAND-02**: Build custom SVG architectural emblem + wordmark for Abhinav Enterprises and zero emoji UI icons (Lucide Icons only)
- [ ] **BRAND-03**: Ensure WCAG AA contrast (`>= 4.5:1` text, `>= 3:1` non-text borders/indicators) and `prefers-reduced-motion` compliance

### Navigation & Shell
- [ ] **NAV-01**: Sticky/clean header with Abhinav Enterprises logo, `Home`, `Company` dropdown (`About Us`, `Our Clients`, `Certifications`), `Expertise` dropdown (`Our Expertise`, `Our Services`), `Projects`, `Career`, phone link placeholder, and Golden Yellow `Contact Us` button
- [ ] **NAV-02**: Accessible mobile navigation drawer / menu with full route access and keyboard/Escape support
- [ ] **NAV-03**: Multi-column corporate footer with quick links to all 9 pages, services, office placeholders, social media links, and back-to-top anchor
- [ ] **NAV-04**: Global WhatsApp floating contact button (`>= 48x48px`, configurable number)

### Core Pages & Portfolio
- [ ] **PAGE-01**: Complete Homepage with all 13 sections matching Concord Construction design grammar
- [ ] **PAGE-02**: About Us page (`/about`) with story, leadership placeholders, engineering values, and safety pledge
- [ ] **PAGE-03**: Our Expertise page (`/expertise`) with structural, highway, geotechnical, BIM/project controls, and heavy equipment fleet
- [ ] **PAGE-04**: Our Services page (`/services`) covering all 12 requested construction services with detailed scopes
- [ ] **PAGE-05**: Our Projects page (`/projects`) + individual `/projects/:slug` detail pages with category filtering and `Completed` / `Ongoing` badges
- [ ] **PAGE-06**: Our Clients page (`/clients`), Certifications page (`/certifications`), Career page (`/career` with job application form), Contact Us page (`/contact` with inquiry form + Google Maps), and 404 page

### Motion, Forms, Performance & QA
- [ ] **TECH-01**: Single-ticker `Lenis` + `GSAP ScrollTrigger` smooth scroll, `useGSAP()` cleanup, `gsap.matchMedia()`, and `Motion` route transitions
- [ ] **TECH-02**: Accessible form validation (`:user-invalid`, blur/input/submit ARIA error sync, honeypot, configurable Formspree/Web3Forms endpoint + safe preview mode)
- [ ] **TECH-03**: Per-route SEO `<title>` and `<meta name="description">`, Organization JSON-LD, optimized hero/gallery images (`fetchpriority="high"` LCP, `loading="lazy"` below fold)
- [ ] **QA-01**: Verified live in Chrome across `320px`–`1920px` with zero console errors, zero horizontal overflow, clean a11y, and polished visuals

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| BRAND-01..03, NAV-01..04, TECH-01 | Phase 1: Foundation, Assets & Layout Shell | Pending |
| PAGE-01..04 | Phase 2: Core Corporate & Service Pages | Pending |
| PAGE-05..06, TECH-02..03 | Phase 3: Portfolio, Career, Contact & SEO | Pending |
| QA-01 | Phase 4: Live Chrome Verification & Polish | Pending |

---
*Requirements defined: 2026-12-05*
