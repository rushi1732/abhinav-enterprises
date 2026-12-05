import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { motion } from 'motion/react';
import {
  ChevronRight,
  ArrowUpRight,
  Phone,
  MapPin,
  CheckCircle2,
  Quote,
  Building2,
  Compass,
  ShieldCheck,
  Clock,
  Award,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import {
  siteConfig,
  clientPlaceholders,
  companyStats,
  whyChooseUsPillars,
  testimonialPlaceholders,
} from '../data/siteData';
import { servicesData, serviceCategories } from '../data/services';
import { projectsData } from '../data/projects';
import { RevealSection } from '../components/MotionPrimitives';
import { ServiceIcon } from '../components/ServiceIcon';
import { InquiryBanner } from '../components/InquiryBanner';

export function HomePage() {
  useDocumentMeta(
    'Civil Construction & Infrastructure EPC',
    'Abhinav Enterprises delivers residential, commercial, industrial, road, bridge, highway, and turnkey civil engineering and infrastructure construction projects.'
  );

  const [activeServiceCat, setActiveServiceCat] = useState('All Services');
  const heroRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-stagger', {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.hero-collage-panel', {
          scale: 0.98,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      });
      return () => mm.revert();
    },
    { scope: heroRef }
  );

  const filteredServices =
    activeServiceCat === 'All Services'
      ? servicesData
      : servicesData.filter((s) => s.category === activeServiceCat);

  const featuredProjects = projectsData.filter((p) => p.featured).slice(0, 4);

  return (
    <div>
      {/* 1. CONCORD-INSPIRED FULL-DISPLAY COMPACT HERO SECTION */}
      <section
        ref={heroRef}
        className="relative w-full bg-brand-canvas overflow-hidden"
        aria-label="Introduction and Key Capabilities"
      >
        <div className="relative w-full border-b border-brand-border/80 pt-5 sm:pt-7 lg:pt-8 pb-6 sm:pb-8 overflow-hidden">
          <div className="site-shell relative">
            {/* Decorative Subtle Architectural Contour SVG (Non-intrusive) */}
            <svg
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute right-4 top-2 w-52 h-52 text-brand-gold/25"
              viewBox="0 0 200 200"
              fill="none"
            >
              <path
                d="M190 10C130 35 155 110 95 140C55 160 25 145 10 190"
                stroke="currentColor"
                strokeWidth="1.25"
              />
              <polygon points="36,44 54,36 44,54" fill="currentColor" />
            </svg>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              {/* Left Column: Headline, Intro, CTAs, Client Placeholders */}
              <div className="lg:col-span-6 space-y-4">
                <p className="hero-stagger inline-flex items-center gap-2 rounded-full bg-white border border-brand-border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-green shadow-2xs">
                  <span className="w-2 h-2 rounded-full bg-brand-gold" aria-hidden="true" />
                  <span>Civil Construction &amp; Infrastructure EPC</span>
                </p>

                <h1 className="hero-stagger font-display text-2xl sm:text-3xl lg:text-[2.15rem] xl:text-[2.45rem] font-extrabold text-brand-ink leading-[1.14] tracking-tight">
                  {siteConfig.heroHeadline}
                </h1>

                <p className="hero-stagger text-sm sm:text-[0.95rem] text-brand-slate leading-relaxed max-w-xl">
                  <strong className="font-semibold text-brand-ink">Abhinav Enterprises</strong>{' '}
                  delivers disciplined execution across{' '}
                  <strong className="font-semibold text-brand-green">
                    Highways, Bridges, Residential, Commercial, Industrial &amp; Turnkey Civil
                    Infrastructure
                  </strong>
                  —engineered for structural resilience and on-schedule handover.
                </p>

                <div className="hero-stagger flex flex-wrap items-center gap-3 pt-0.5">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 rounded-lg bg-brand-green hover:bg-brand-green-dark text-white font-bold text-xs sm:text-sm px-5 py-2.5 min-h-[44px] shadow-sm transition-all"
                  >
                    <span>Contact Us</span>
                    <ChevronRight
                      className="w-4 h-4 text-brand-gold transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 rounded-lg border border-brand-green/25 bg-white hover:border-brand-green text-brand-green font-semibold text-xs sm:text-sm px-4 py-2.5 min-h-[44px] transition-colors"
                  >
                    <span>Explore Projects</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                {/* Hero Client Placeholder Strip (Echoing Concord Reference) */}
                <div className="hero-stagger pt-3 border-t border-brand-border/80">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-ink">
                      Our Clients &amp; Partner Sectors:
                    </p>
                    <Link
                      to="/clients"
                      className="text-xs font-semibold text-brand-green hover:underline"
                    >
                      Client Slots &rarr;
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {clientPlaceholders.slice(0, 4).map((client) => (
                      <div
                        key={client.id}
                        className="rounded-lg bg-white border border-brand-border px-2.5 py-2 flex flex-col justify-between min-h-[54px] shadow-2xs"
                      >
                        <span className="text-[9px] font-bold tracking-wider text-brand-gold-dark uppercase">
                          {client.slotCode}
                        </span>
                        <span className="text-[11px] font-semibold text-brand-slate leading-tight mt-0.5">
                          {client.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Concord-Inspired Diagonal Faceted Infrastructure Collage */}
              <div className="lg:col-span-6">
                <div className="hero-collage-panel relative w-full h-[290px] sm:h-[340px] lg:h-[385px] xl:h-[410px] rounded-2xl bg-white p-2 shadow-lg border border-brand-border">
                  <div className="relative h-full w-full overflow-hidden rounded-xl bg-white">
                    {/* Facet 1: Top Highway Interchange */}
                    <div className="hero-facet-1 group absolute inset-0 overflow-hidden bg-brand-surface">
                      <img
                        src="/images/hero-highway.webp"
                        alt="Multi-lane expressway interchange and concrete flyover constructed for regional corridor connectivity"
                        width={1376}
                        height={768}
                        fetchPriority="high"
                        loading="eager"
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    {/* Facet 2: Right Cable-Stayed & Concrete Bridge Wedge */}
                    <div className="hero-facet-2 group absolute inset-0 overflow-hidden bg-brand-surface">
                      <img
                        src="/images/hero-bridge.webp"
                        alt="Prestressed concrete and cable-stayed river bridge engineering at sunrise"
                        width={1376}
                        height={768}
                        fetchPriority="high"
                        loading="eager"
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    {/* Facet 3: Bottom-Left Commercial High-Rise & Cranes */}
                    <div className="hero-facet-3 group absolute inset-0 overflow-hidden bg-brand-surface">
                      <img
                        src="/images/hero-commercial.webp"
                        alt="Modern commercial concrete and steel tower construction with tower cranes"
                        width={1376}
                        height={768}
                        loading="eager"
                        className="h-full w-full object-cover object-left-bottom transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    {/* Facet 4: Bottom-Right Civil Engineer Inspecting Blueprints */}
                    <div className="hero-facet-4 group absolute inset-0 overflow-hidden bg-brand-surface">
                      <img
                        src="/images/hero-engineer.webp"
                        alt="Civil engineer in yellow hard hat and dark green safety vest reviewing site blueprints"
                        width={1376}
                        height={768}
                        loading="eager"
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Bleed Golden Yellow Foundation Bar (Concord Reference Bottom Strip) */}
        <div className="relative w-full bg-brand-gold text-brand-ink shadow-md">
          <div className="site-shell">
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="md:col-span-4 flex items-center gap-3 py-3 sm:py-3.5 md:pr-6 border-b md:border-b-0 md:border-r border-brand-ink/15">
                <div className="rounded-lg bg-brand-green/10 p-2 text-brand-green shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-brand-green">
                    Contact Us
                  </p>
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="block truncate text-xs sm:text-sm font-bold text-brand-ink hover:underline"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="md:col-span-4 flex items-center gap-3 py-3 sm:py-3.5 md:px-6">
                <div className="rounded-lg bg-brand-green/10 p-2 text-brand-green shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-brand-green">
                    Our Location
                  </p>
                  <p className="truncate text-xs sm:text-sm font-bold text-brand-ink">
                    {siteConfig.contact.addressLine2}
                  </p>
                </div>
              </div>

              <div className="md:col-span-4 flex items-stretch justify-end">
                <Link
                  to="/contact"
                  className="group w-full flex items-center justify-between gap-3 bg-brand-green hover:bg-brand-green-dark text-white px-5 py-3 sm:py-3.5 md:rounded-tl-xl transition-colors"
                >
                  <span>
                    <span className="block text-[10px] font-semibold uppercase tracking-widest text-brand-gold">
                      Project &amp; Tender Desk
                    </span>
                    <span className="block font-display text-sm sm:text-base font-bold">
                      Connect with Our Engineering Team
                    </span>
                  </span>
                  <ChevronRight
                    className="w-4 h-4 text-brand-gold shrink-0 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMPANY STATISTICS SECTION (Placeholder Metrics with Clean Transparency) */}
      <RevealSection className="py-10 sm:py-12 bg-white border-b border-brand-border">
        <div className="site-shell">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6" data-reveal>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green">
                Corporate Footprint
              </p>
              <h2 className="font-display text-2xl font-extrabold text-brand-ink mt-1">
                Operational Scale &amp; Readiness
              </h2>
            </div>
            <p className="text-xs font-medium text-brand-muted bg-brand-canvas border border-brand-border rounded-full px-3.5 py-1.5 w-fit">
              Editable KPI placeholders — update verified figures in{' '}
              <code className="text-brand-green font-semibold">src/data/siteData.js</code>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {companyStats.map((stat) => (
              <div
                key={stat.id}
                data-reveal
                className="relative rounded-xl border border-brand-border bg-brand-canvas p-5 transition-colors hover:border-brand-gold"
              >
                <span className="block h-1 w-9 bg-brand-gold rounded-full mb-3" aria-hidden="true" />
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-brand-green tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm font-bold text-brand-ink">{stat.label}</p>
                <p className="mt-0.5 text-xs text-brand-muted">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* 3. ABOUT US INTRODUCTION */}
      <RevealSection className="py-12 sm:py-16 bg-white">
        <div className="site-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6" data-reveal>
              <div className="relative rounded-2xl overflow-hidden border border-brand-border shadow-lg">
                <img
                  src="/images/about-team.webp"
                  alt="Abhinav Enterprises civil engineering supervision reviewing structural blueprints at an elevated viaduct site"
                  width={1376}
                  height={768}
                  loading="lazy"
                  className="w-full h-auto aspect-[16/10] object-cover"
                />
                <div className="bg-brand-green text-white px-6 py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-brand-gold">
                      Engineering Accountability
                    </p>
                    <p className="text-sm font-semibold mt-0.5">
                      Turnkey Civil Execution &amp; General Contracting
                    </p>
                  </div>
                  <Building2 className="w-6 h-6 text-brand-gold shrink-0" aria-hidden="true" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6" data-reveal>
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-green">
                <span className="inline-block w-6 h-0.5 bg-brand-gold" aria-hidden="true" />
                <span>About Abhinav Enterprises</span>
              </p>

              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-ink leading-tight">
                Engineered Foundations for Public, Industrial &amp; Urban Growth
              </h2>

              <p className="text-base text-brand-slate leading-relaxed">
                Abhinav Enterprises operates as an integrated civil construction and infrastructure
                partner serving government authorities, industrial enterprises, commercial
                developers, and private institutions. From deep foundation piling and expressway
                carriageways to multi-storey complexes, our site teams uphold rigorous IS and IRC
                engineering standards.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                {[
                  'Full-spectrum Civil & Turnkey EPC delivery',
                  'Dedicated on-site QA/QC & HSE inspection',
                  'Modern fleet & precision survey mobilization',
                  'Transparent RA billing & milestone tracking',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm font-medium text-brand-ink">
                    <CheckCircle2
                      className="w-4 h-4 text-brand-green shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-green hover:bg-brand-green-dark text-white font-bold text-sm px-6 py-3 min-h-[46px] transition-colors"
                >
                  <span>Read Company Profile</span>
                  <ChevronRight className="w-4 h-4 text-brand-gold" aria-hidden="true" />
                </Link>
                <Link
                  to="/certifications"
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand-green hover:text-brand-gold-dark transition-colors min-h-[44px]"
                >
                  <Award className="w-4 h-4 text-brand-gold-dark" aria-hidden="true" />
                  <span>Standards &amp; Compliance &rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 4. OUR SERVICES SECTION (All 12 Services with Category Tabs) */}
      <RevealSection className="py-12 sm:py-16 bg-brand-canvas border-y border-brand-border">
        <div className="site-shell">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7" data-reveal>
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-green mb-1.5">
                <span className="inline-block w-6 h-0.5 bg-brand-gold" aria-hidden="true" />
                <span>Our Core Capabilities</span>
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-ink">
                Comprehensive Civil &amp; Infrastructure Services
              </h2>
              <p className="mt-2 text-sm sm:text-base text-brand-slate">
                Twelve specialized civil engineering, building construction, highway, bridge, and
                turnkey contracting divisions aligned under unified project management.
              </p>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-lg border border-brand-green bg-white hover:bg-brand-green hover:text-white text-brand-green font-bold text-sm px-5 py-3 min-h-[44px] transition-colors shrink-0 w-fit"
            >
              <span>All 12 Services Detailed</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Interactive Service Category Filter */}
          <div
            role="tablist"
            aria-label="Filter services by division"
            className="flex flex-wrap gap-2 mb-8"
            data-reveal
          >
            {serviceCategories.map((cat) => {
              const active = activeServiceCat === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveServiceCat(cat)}
                  className={`relative rounded-lg px-4 py-2.5 text-xs sm:text-sm font-bold min-h-[44px] transition-colors cursor-pointer ${
                    active
                      ? 'bg-brand-green text-white shadow-xs'
                      : 'bg-white border border-brand-border text-brand-slate hover:border-brand-green hover:text-brand-green'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="homeServiceTabIndicator"
                      className="absolute inset-x-3 bottom-1 h-0.5 bg-brand-gold rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Clean Structured Service Grid (4-col on wide screens) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredServices.map((srv) => (
              <article
                key={srv.id}
                className="group flex flex-col justify-between bg-white border border-brand-border rounded-xl p-5 transition-all duration-200 hover:border-brand-gold hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="rounded-lg bg-brand-green-soft p-2.5 text-brand-green group-hover:bg-brand-green group-hover:text-brand-gold transition-colors">
                      <ServiceIcon name={srv.iconName} className="w-5 h-5" />
                    </div>
                    <span className="font-display text-xs font-extrabold tracking-widest text-brand-muted">
                      {srv.number}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-brand-ink group-hover:text-brand-green transition-colors">
                    {srv.title}
                  </h3>
                  <p className="mt-2 text-sm text-brand-slate leading-relaxed">
                    {srv.shortSummary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-brand-border/70 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-brand-muted uppercase tracking-wider">
                    {srv.category}
                  </span>
                  <Link
                    to={`/services#${srv.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-brand-green hover:text-brand-gold-dark"
                  >
                    <span>Scope</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* 5. FEATURED PROJECTS GALLERY */}
      <RevealSection className="py-12 sm:py-16 bg-white">
        <div className="site-shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-7" data-reveal>
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-green mb-1.5">
                <span className="inline-block w-6 h-0.5 bg-brand-gold" aria-hidden="true" />
                <span>Featured Infrastructure Portfolio</span>
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-ink">
                Selected Project Templates &amp; Execution Showcase
              </h2>
              <p className="mt-1.5 text-sm text-brand-muted">
                Representative portfolio structure showcasing completed and ongoing engineering
                works. Editable directly in{' '}
                <code className="text-brand-green font-semibold">src/data/projects.js</code>.
              </p>
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-gold hover:bg-brand-gold-dark text-brand-ink font-bold text-sm px-5 py-2.5 min-h-[44px] transition-colors shrink-0 w-fit"
            >
              <span>Explore Full Portfolio</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                data-reveal
                className="group overflow-hidden rounded-xl border border-brand-border bg-white shadow-xs transition-all duration-300 hover:shadow-lg hover:border-brand-gold/80 flex flex-col"
              >
                <Link
                  to={`/projects/${project.slug}`}
                  className="relative block aspect-[16/10] overflow-hidden bg-brand-surface"
                >
                  <img
                    src={project.image}
                    alt={project.name}
                    width={1376}
                    height={768}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold shadow-xs ${
                        project.status === 'Completed'
                          ? 'bg-brand-green text-white'
                          : 'bg-brand-gold text-brand-ink'
                      }`}
                    >
                      {project.status}
                    </span>
                    <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-brand-ink shadow-xs">
                      {project.category}
                    </span>
                  </div>
                </Link>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <p className="text-[11px] font-semibold text-brand-muted">{project.location}</p>
                    <h3 className="font-display text-base font-bold text-brand-ink mt-1 group-hover:text-brand-green transition-colors">
                      <Link to={`/projects/${project.slug}`}>{project.name}</Link>
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-brand-slate leading-relaxed line-clamp-3">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-brand-border flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-brand-muted truncate">
                      {project.contractType}
                    </span>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-brand-green hover:text-brand-gold-dark shrink-0"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* 6. WHY CHOOSE US (Deep Forest Green Architectural Band) */}
      <RevealSection className="surface-dark py-12 sm:py-16 bg-brand-green bg-blueprint-grid-dark text-white">
        <div className="site-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5" data-reveal>
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
                <span className="inline-block w-6 h-0.5 bg-brand-gold" aria-hidden="true" />
                <span>Why Choose Abhinav Enterprises</span>
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
                Built on Engineering Rigor, Transparent Governance &amp; Safety
              </h2>
              <p className="text-base text-white/80 leading-relaxed">
                Infrastructure assets demand decades of structural endurance. Our execution
                framework integrates pre-construction planning, certified material sourcing, and
                real-time progress visibility.
              </p>
              <div className="pt-2">
                <Link
                  to="/expertise"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-gold hover:bg-brand-gold-dark text-brand-ink font-bold text-sm px-6 py-3.5 min-h-[48px] transition-colors"
                >
                  <span>Explore Our Expertise</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {whyChooseUsPillars.map((pillar, idx) => (
                <div
                  key={pillar.id}
                  data-reveal
                  className="rounded-xl border border-white/15 bg-white/5 p-6 backdrop-blur-xs space-y-3 hover:border-brand-gold/70 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-extrabold text-brand-gold tracking-widest">
                      0{idx + 1}
                    </span>
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-white/90">
                      {pillar.metricLabel}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{pillar.title}</h3>
                  <p className="text-sm text-white/75 leading-relaxed">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 7. OUR EXPERTISE HIGHLIGHT */}
      <RevealSection className="py-12 sm:py-16 bg-white">
        <div className="site-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5" data-reveal>
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-green">
                <span className="inline-block w-6 h-0.5 bg-brand-gold" aria-hidden="true" />
                <span>Technical Engineering Expertise</span>
              </p>

              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-ink leading-tight">
                From Subsurface Piling to Digital Project Controls
              </h2>

              <p className="text-base text-brand-slate leading-relaxed">
                Whether mobilizing hydraulic piling rigs for river bridges or coordinating
                multi-disciplinary MEP installations on commercial towers, our engineers combine
                field-proven civil practices with modern BIM and critical-path scheduling.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {[
                  {
                    icon: Compass,
                    title: 'Survey & Geotech',
                    desc: 'Total station alignment & soil bearing analysis',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'QA/QC Labs',
                    desc: 'Concrete cube, steel tensile & bitumen audits',
                  },
                  {
                    icon: Clock,
                    title: 'EPC Scheduling',
                    desc: 'Critical-path milestone & resource tracking',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-brand-border bg-brand-canvas p-4 space-y-2"
                    >
                      <Icon className="w-5 h-5 text-brand-gold-dark" aria-hidden="true" />
                      <h3 className="font-display text-sm font-bold text-brand-ink">
                        {item.title}
                      </h3>
                      <p className="text-xs text-brand-slate leading-relaxed">{item.desc}</p>
                    </div>
                  );
                })}
              </div>

              <Link
                to="/expertise"
                className="inline-flex items-center gap-2 text-sm font-bold text-brand-green hover:text-brand-gold-dark pt-1"
              >
                <span>See Full Engineering Capabilities</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-6" data-reveal>
              <div className="grid grid-cols-2 gap-4">
                <div className="overflow-hidden rounded-2xl border border-brand-border shadow-sm">
                  <img
                    src="/images/expertise-bim.webp"
                    alt="Engineering team analyzing 3D bridge structural models and blueprints"
                    width={1264}
                    height={848}
                    loading="lazy"
                    className="w-full h-full object-cover aspect-[4/3]"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-brand-border shadow-sm mt-6">
                  <img
                    src="/images/project-civil.webp"
                    alt="Deep foundation piling rig and steel rebar reinforcement cages under construction"
                    width={1376}
                    height={768}
                    loading="lazy"
                    className="w-full h-full object-cover aspect-[4/3]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 8. CLIENT TESTIMONIALS SECTION (Honest Placeholder Framing) */}
      <RevealSection className="py-12 sm:py-16 bg-brand-canvas border-t border-brand-border">
        <div className="site-shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7" data-reveal>
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-green mb-1.5">
                <span className="inline-block w-6 h-0.5 bg-brand-gold" aria-hidden="true" />
                <span>Client Perspectives</span>
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-ink">
                Testimonial Reference Slots
              </h2>
            </div>
            <p className="text-xs font-medium text-brand-muted bg-white border border-brand-border rounded-full px-3.5 py-1.5 w-fit">
              Structured placeholders — awaiting signed client endorsements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonialPlaceholders.map((item) => (
              <blockquote
                key={item.id}
                data-reveal
                className="flex flex-col justify-between rounded-2xl border border-brand-border bg-white p-6 shadow-2xs space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Quote className="w-6 h-6 text-brand-gold" aria-hidden="true" />
                    <span className="rounded-md bg-brand-gold-soft px-2.5 py-1 text-[11px] font-bold text-brand-green">
                      {item.projectRef}
                    </span>
                  </div>
                  <p className="text-sm text-brand-slate leading-relaxed">{item.quote}</p>
                </div>

                <footer className="pt-4 border-t border-brand-border/80">
                  <p className="text-sm font-bold text-brand-ink">{item.author}</p>
                  <p className="text-xs text-brand-muted mt-0.5">
                    {item.role} &bull; {item.organization}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* 9. STRONG CALL-TO-ACTION */}
      <InquiryBanner />
    </div>
  );
}
