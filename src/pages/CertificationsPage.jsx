import { Link } from 'react-router-dom';
import { Award, ShieldCheck, CheckCircle2, FileCheck2, HardHat, ChevronRight } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { RevealSection } from '../components/MotionPrimitives';
import { InquiryBanner } from '../components/InquiryBanner';
import { certificationPlaceholders } from '../data/siteData';

const qaProtocols = [
  'Batching plant slump cone & 7/28-day compressive cube testing per IS 456',
  'Ultrasonic pulse velocity & rebound hammer testing on critical structural joints',
  'Chemical & tensile strength batch certification for Fe-500D / Fe-550D steel rebar',
  'MORTH sieve analysis, bitumen extraction, and Marshall stability checks',
  'Daily PPE, scaffold green-tag inspection, and excavation permit audits',
];

export function CertificationsPage() {
  useDocumentMeta(
    'Certifications & Compliance',
    'Quality management, HSE safety frameworks, contractor enlistment slots, and statutory compliance placeholders for Abhinav Enterprises.'
  );

  return (
    <div>
      <PageHeader
        eyebrow="Quality, Safety & Statutory Governance"
        title="Certifications & Compliance Framework"
        description="Transparent credential slots for ISO management systems, government contractor enlistments, and statutory registrations—ready for verified certificate IDs."
        breadcrumbs={[{ label: 'Company', to: '/about' }, { label: 'Certifications' }]}
      />

      {/* Compliance Notice + Cards */}
      <RevealSection className="py-11 sm:py-14 bg-white">
        <div className="site-shell">
          <div
            data-reveal
            className="mb-10 rounded-xl border border-brand-gold/50 bg-brand-gold-soft/70 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <FileCheck2 className="w-5 h-5 text-brand-green shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-brand-ink">
                <strong>Placeholder Transparency:</strong> Certificate registration numbers and
                accreditation dates below are structured placeholders editable in{' '}
                <code className="font-semibold text-brand-green">src/data/siteData.js</code> once
                copies are supplied.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-green hover:underline shrink-0"
            >
              <span>Request PQ Dossier</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificationPlaceholders.map((cert) => (
              <article
                key={cert.id}
                data-reveal
                className="rounded-2xl border border-brand-border bg-brand-canvas p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-brand-green px-3 py-1 text-xs font-extrabold tracking-wider text-brand-gold">
                      <Award className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{cert.code}</span>
                    </span>
                    <ShieldCheck className="w-5 h-5 text-brand-green" aria-hidden="true" />
                  </div>

                  <h2 className="font-display text-xl font-bold text-brand-ink">{cert.title}</h2>
                  <p className="text-sm text-brand-slate leading-relaxed">{cert.summary}</p>
                </div>

                <dl className="pt-4 border-t border-brand-border space-y-2 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt className="font-semibold text-brand-muted">Certificate Status:</dt>
                    <dd className="font-bold text-brand-green text-right">{cert.status}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="font-semibold text-brand-muted">Issuing Authority:</dt>
                    <dd className="font-medium text-brand-ink text-right">{cert.issuingBody}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="font-semibold text-brand-muted">Validity:</dt>
                    <dd className="font-medium text-brand-ink text-right">{cert.validity}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Field QA/QC & HSE Protocols */}
      <RevealSection className="py-11 sm:py-14 bg-brand-canvas border-t border-brand-border">
        <div className="site-shell grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5" data-reveal>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-green">
              <HardHat className="w-4 h-4 text-brand-gold-dark" aria-hidden="true" />
              <span>Site Quality &amp; Safety Standards</span>
            </p>
            <h2 className="font-display text-3xl font-extrabold text-brand-ink">
              Field-Level Material Testing &amp; Zero-Harm Protocols
            </h2>
            <p className="text-base text-brand-slate leading-relaxed">
              Certification paperwork only creates value when reinforced daily on site. Every active
              Abhinav Enterprises package maintains dedicated field logs and verification checkpoints.
            </p>
            <ul className="space-y-3 pt-1">
              {qaProtocols.map((protocol) => (
                <li key={protocol} className="flex items-start gap-2.5 text-sm font-medium text-brand-ink">
                  <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-1" aria-hidden="true" />
                  <span>{protocol}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6" data-reveal>
            <div className="rounded-2xl overflow-hidden border border-brand-border shadow-md">
              <img
                src="/images/project-civil.webp"
                alt="Reinforcement assembly and piling inspection on a structured civil engineering site"
                width={1376}
                height={768}
                loading="lazy"
                className="w-full h-auto aspect-[16/10] object-cover"
              />
            </div>
          </div>
        </div>
      </RevealSection>

      <InquiryBanner />
    </div>
  );
}
