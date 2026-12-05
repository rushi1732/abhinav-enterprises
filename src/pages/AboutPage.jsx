import { Link } from 'react-router-dom';
import {
  Target,
  Eye,
  ShieldCheck,
  HardHat,
  CheckCircle2,
  Building2,
  UserCheck,
  ChevronRight,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { RevealSection } from '../components/MotionPrimitives';
import { InquiryBanner } from '../components/InquiryBanner';
import { companyStats } from '../data/siteData';

const values = [
  {
    icon: ShieldCheck,
    title: 'Structural Integrity First',
    desc: 'Zero compromises on reinforcement grade, concrete slump/cube strength, or foundation depth verification.',
  },
  {
    icon: HardHat,
    title: 'Safety as Culture',
    desc: 'Daily PPE compliance, scaffolding load checks, and structured HSE drills protect every worker on site.',
  },
  {
    icon: Building2,
    title: 'Schedule Predictability',
    desc: 'Integrated procurement and equipment deployment ensure milestones align with client operational commitments.',
  },
  {
    icon: UserCheck,
    title: 'Transparent Contracting',
    desc: 'Clear BOQ measurement logs, audit-ready billing, and ethical stakeholder communication across every phase.',
  },
];

const leadershipPlaceholders = [
  {
    role: 'Managing Director / Founder',
    name: '[Director Name — Placeholder]',
    focus: 'Corporate Strategy, Public & Private EPC Alliances',
  },
  {
    role: 'Head of Civil & Highway Operations',
    name: '[Operations Lead — Placeholder]',
    focus: 'Multi-Site Execution, Heavy Fleet & Resource Mobilization',
  },
  {
    role: 'Chief Structural & QA/QC Lead',
    name: '[Engineering Lead — Placeholder]',
    focus: 'Structural Design Coordination, IS/IRC Material Audits',
  },
];

export function AboutPage() {
  useDocumentMeta(
    'About Us',
    'Learn about Abhinav Enterprises—our civil engineering mission, leadership framework, quality standards, and turnkey infrastructure approach.'
  );

  return (
    <div>
      <PageHeader
        eyebrow="About Abhinav Enterprises"
        title="Civil Engineering Discipline Built on Trust and Execution"
        description="Abhinav Enterprises is a specialized Civil Construction and Infrastructure EPC company delivering public, industrial, commercial, and residential assets."
        breadcrumbs={[{ label: 'Company' }, { label: 'About Us' }]}
      />

      {/* Company Overview */}
      <RevealSection className="py-11 sm:py-14 bg-white">
        <div className="site-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5" data-reveal>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-ink">
                Built to Execute Complex Infrastructure Mandates
              </h2>
              <p className="text-base text-brand-slate leading-relaxed">
                From arterial highways and prestressed concrete bridges to multi-storey commercial
                towers and industrial plants, Abhinav Enterprises brings field-tested engineering
                judgment to every construction challenge.
              </p>
              <p className="text-base text-brand-slate leading-relaxed">
                Our operational model unifies geotechnical planning, structural concrete and steel
                erection, utility integration, and disciplined contract administration so clients
                receive durable infrastructure delivered on budget and schedule.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  'Residential & Commercial Towers',
                  'Industrial Plants & Warehousing',
                  'Roads, Bridges & Expressways',
                  'Turnkey EPC & General Contracting',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm font-semibold text-brand-ink">
                    <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6" data-reveal>
              <div className="rounded-2xl overflow-hidden border border-brand-border shadow-md">
                <img
                  src="/images/hero-engineer.webp"
                  alt="Site engineer reviewing structural drawings at bridge infrastructure project"
                  width={1376}
                  height={768}
                  className="w-full h-auto aspect-[16/10] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Vision & Mission */}
      <RevealSection className="py-11 sm:py-14 bg-brand-canvas border-y border-brand-border">
        <div className="site-shell grid grid-cols-1 md:grid-cols-2 gap-7">
          <div
            data-reveal
            className="rounded-2xl bg-white border border-brand-border p-8 space-y-4 shadow-2xs"
          >
            <div className="inline-flex items-center justify-center rounded-xl bg-brand-green p-3 text-brand-gold">
              <Eye className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-extrabold text-brand-ink">Our Vision</h2>
            <p className="text-base text-brand-slate leading-relaxed">
              To stand among India&apos;s most dependable civil construction and infrastructure EPC
              enterprises—recognized for structural longevity, ethical project execution, and
              benchmark workplace safety across every public and private asset we build.
            </p>
          </div>

          <div
            data-reveal
            className="rounded-2xl bg-brand-green text-white p-8 space-y-4 shadow-sm surface-dark"
          >
            <div className="inline-flex items-center justify-center rounded-xl bg-brand-gold p-3 text-brand-ink">
              <Target className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-extrabold text-white">Our Mission</h2>
            <p className="text-base text-white/85 leading-relaxed">
              Deliver precision-engineered civil infrastructure through empowered site teams,
              rigorous quality verification, modern equipment deployment, and transparent milestone
              governance that builds enduring trust with clients and communities.
            </p>
          </div>
        </div>
      </RevealSection>

      {/* Core Values */}
      <RevealSection className="py-11 sm:py-14 bg-white">
        <div className="site-shell">
          <div className="max-w-2xl mb-10" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green">
              Operating Principles
            </p>
            <h2 className="font-display text-3xl font-extrabold text-brand-ink mt-1">
              Core Values That Guide Every Site
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  data-reveal
                  className="rounded-xl border border-brand-border bg-brand-canvas p-6 space-y-3"
                >
                  <Icon className="w-6 h-6 text-brand-gold-dark" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-brand-ink">{val.title}</h3>
                  <p className="text-sm text-brand-slate leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </RevealSection>

      {/* Leadership Placeholders & Stats */}
      <RevealSection className="py-11 sm:py-14 bg-brand-canvas border-t border-brand-border">
        <div className="site-shell space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4" data-reveal>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green">
                Governance &amp; Key Figures
              </p>
              <h2 className="font-display text-3xl font-extrabold text-brand-ink mt-1">
                Leadership &amp; Organizational Placeholders
              </h2>
            </div>
            <Link
              to="/career"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-green hover:text-brand-gold-dark"
            >
              <span>Join Our Engineering Team</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {leadershipPlaceholders.map((leader) => (
              <div
                key={leader.role}
                data-reveal
                className="rounded-xl bg-white border border-brand-border p-6 space-y-2"
              >
                <span className="inline-block rounded-full bg-brand-gold-soft px-3 py-1 text-[11px] font-bold text-brand-green">
                  Leadership Slot
                </span>
                <h3 className="font-display text-lg font-bold text-brand-ink pt-1">
                  {leader.name}
                </h3>
                <p className="text-sm font-semibold text-brand-green">{leader.role}</p>
                <p className="text-xs text-brand-slate leading-relaxed pt-1">{leader.focus}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {companyStats.map((stat) => (
              <div
                key={stat.id}
                data-reveal
                className="rounded-xl bg-white border border-brand-border p-5"
              >
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-brand-green">
                  {stat.value}
                </p>
                <p className="text-xs font-bold text-brand-ink mt-1">{stat.label}</p>
                <p className="text-[11px] text-brand-muted mt-0.5">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      <InquiryBanner />
    </div>
  );
}
