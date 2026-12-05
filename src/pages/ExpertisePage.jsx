import { Link } from 'react-router-dom';
import {
  Compass,
  Layers,
  Cpu,
  Truck,
  ShieldAlert,
  FileSpreadsheet,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { RevealSection } from '../components/MotionPrimitives';
import { InquiryBanner } from '../components/InquiryBanner';

const disciplines = [
  {
    icon: Compass,
    title: 'Geotechnical Survey & Deep Foundations',
    summary:
      'Total-station alignment, borehole coordination, bored cast-in-situ piling, diaphragm shoring walls, and dewatering engineering for varied soil strata.',
    specs: ['Bored & Driven Pile Foundations', 'Deep Basement Shoring Systems', 'Plate Load & Soil Bearing Audits'],
  },
  {
    icon: Layers,
    title: 'Structural RCC, Prestressed & Steel Engineering',
    summary:
      'High-grade M40–M60 concrete placement, PSC bridge girder tensioning, post-tensioned commercial floor plates, and heavy pre-engineered steel erection.',
    specs: ['Aluminum & System Formwork', 'PSC Box & I-Girder Casting', 'IS 800 Structural Steel Trusses'],
  },
  {
    icon: Truck,
    title: 'Highway Pavements & Fleet Mobilization',
    summary:
      'Integrated earthmoving, wet mix macadam (WMM), hot-mix bituminous paving, and slip-form PQC rigid carriageways executed with calibrated heavy equipment.',
    specs: ['Sensor-Guided Asphalt Paving', 'Laser-Screeded Industrial Slabs', 'Tandem Vibratory Compaction'],
  },
  {
    icon: Cpu,
    title: 'BIM Coordination & Project Controls',
    summary:
      '3D structural/MEP clash detection, automated bar-bending schedules (BBS), critical-path scheduling, and milestone-linked progress dashboards.',
    specs: ['CAD / BIM Drawing Verification', 'Automated BOQ & Cost Controls', 'As-Built Digital Documentation'],
  },
  {
    icon: ShieldAlert,
    title: 'Health, Safety & Environmental Governance (HSE)',
    summary:
      'Zero-harm construction site discipline covering permit-to-work systems, elevated scaffolding tagging, crane load certification, and worker welfare.',
    specs: ['Daily Safety Tool-Box Talks', 'Work-at-Height & Trench Permits', 'Dust & Debris Site Mitigation'],
  },
  {
    icon: FileSpreadsheet,
    title: 'QA/QC Field Testing & Tender Compliance',
    summary:
      'In-house field laboratory calibration paired with NABL-accredited third-party material verification meeting CPWD, PWD, MORTH, and IRC benchmarks.',
    specs: ['7 & 28-Day Cube Strength Logs', 'Bitumen, Aggregate & Rebar Testing', 'Audit-Ready RA Billing Records'],
  },
];

const lifecyclePhases = [
  { step: '01', phase: 'Site Assessment & Tender Engineering', detail: 'Topography survey, soil investigation review, constructability audit, and BOQ rate mapping.' },
  { step: '02', phase: 'Mobilization & Method Statements', detail: 'Site hoarding, batching/material yard setup, safety induction, and approved method statements.' },
  { step: '03', phase: 'Controlled Structural & Civil Execution', detail: 'Stage-gated reinforcement checks, pouring sign-offs, and weekly schedule tracking.' },
  { step: '04', phase: 'Testing, Commissioning & Handover', detail: 'Load tests, snag rectification, statutory closeout files, and operational asset handover.' },
];

export function ExpertisePage() {
  useDocumentMeta(
    'Our Expertise',
    'Explore the civil engineering disciplines, geotechnical capabilities, BIM controls, heavy equipment readiness, and QA/QC processes at Abhinav Enterprises.'
  );

  return (
    <div>
      <PageHeader
        eyebrow="Engineering & Technical Depth"
        title="Our Expertise Across the Civil Infrastructure Lifecycle"
        description="Combining field-tested civil craftsmanship, calibrated machinery, and structured EPC project controls to deliver resilient structures."
        breadcrumbs={[{ label: 'Expertise' }, { label: 'Our Expertise' }]}
      />

      {/* Engineering Split Highlight */}
      <RevealSection className="py-11 sm:py-14 bg-white">
        <div className="site-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5" data-reveal>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green">
                Technical Execution Advantage
              </p>
              <h2 className="font-display text-3xl font-extrabold text-brand-ink">
                Digital Engineering Precision Meets Heavy Site Mobilization
              </h2>
              <p className="text-base text-brand-slate leading-relaxed">
                Every civil structure succeeds or fails at the intersection of design validation
                and disciplined field execution. Our engineers review structural drawings, rebar
                detailing, concrete mix designs, and drainage gradients well before site mobilization.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-green hover:bg-brand-green-dark text-white font-bold text-sm px-5 py-3 min-h-[44px] transition-colors"
                >
                  <span>Explore All 12 Services</span>
                  <ArrowUpRight className="w-4 h-4 text-brand-gold" aria-hidden="true" />
                </Link>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-lg border border-brand-border bg-brand-canvas hover:border-brand-green text-brand-ink font-semibold text-sm px-5 py-3 min-h-[44px] transition-colors"
                >
                  <span>See Portfolio Applications</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6" data-reveal>
              <div className="rounded-2xl overflow-hidden border border-brand-border shadow-lg">
                <img
                  src="/images/expertise-bim.webp"
                  alt="Structural engineers analyzing 3D digital bridge model and site blueprints"
                  width={1264}
                  height={848}
                  className="w-full h-auto aspect-[16/10] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 6 Core Disciplines */}
      <RevealSection className="py-11 sm:py-14 bg-brand-canvas border-y border-brand-border">
        <div className="site-shell">
          <div className="max-w-2xl mb-10" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green">
              Specialized Divisions
            </p>
            <h2 className="font-display text-3xl font-extrabold text-brand-ink mt-1">
              Six Engineering Pillars of Delivery
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {disciplines.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  data-reveal
                  className="rounded-xl bg-white border border-brand-border p-6 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="inline-flex rounded-lg bg-brand-green-soft p-3 text-brand-green">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-brand-ink">{item.title}</h3>
                    <p className="text-sm text-brand-slate leading-relaxed">{item.summary}</p>
                  </div>

                  <ul className="space-y-2 pt-3 border-t border-brand-border/80">
                    {item.specs.map((spec) => (
                      <li key={spec} className="flex items-center gap-2 text-xs font-semibold text-brand-ink">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold-dark shrink-0" aria-hidden="true" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </RevealSection>

      {/* 4-Stage EPC Lifecycle */}
      <RevealSection className="py-11 sm:py-14 bg-white">
        <div className="site-shell">
          <div className="max-w-2xl mb-10" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green">
              Execution Methodology
            </p>
            <h2 className="font-display text-3xl font-extrabold text-brand-ink mt-1">
              Structured 4-Stage Project Governance
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {lifecyclePhases.map((stage) => (
              <div
                key={stage.step}
                data-reveal
                className="rounded-xl border border-brand-border bg-brand-canvas p-6 space-y-3"
              >
                <span className="inline-block rounded-md bg-brand-green px-2.5 py-1 text-xs font-extrabold text-brand-gold">
                  STAGE {stage.step}
                </span>
                <h3 className="font-display text-base font-bold text-brand-ink">{stage.phase}</h3>
                <p className="text-sm text-brand-slate leading-relaxed">{stage.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      <InquiryBanner />
    </div>
  );
}
