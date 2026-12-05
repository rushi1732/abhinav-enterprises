import { Link } from 'react-router-dom';
import { Building, Landmark, Factory, Home, Route, Quote, ChevronRight } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { RevealSection } from '../components/MotionPrimitives';
import { InquiryBanner } from '../components/InquiryBanner';
import { clientPlaceholders, testimonialPlaceholders } from '../data/siteData';

const sectorGroups = [
  {
    icon: Route,
    title: 'Public Works & Highway Authorities',
    desc: 'State PWD divisions, municipal corporations, and national highway subcontracting packages.',
  },
  {
    icon: Factory,
    title: 'Manufacturing & Industrial Parks',
    desc: 'Process factories, automated warehousing complexes, industrial estates, and utility corridors.',
  },
  {
    icon: Building,
    title: 'Commercial & Institutional Groups',
    desc: 'Corporate office parks, educational campuses, healthcare blocks, and retail hubs.',
  },
  {
    icon: Home,
    title: 'Residential Developers & Townships',
    desc: 'Multi-tower apartment complexes, gated villa townships, and civic amenity buildings.',
  },
  {
    icon: Landmark,
    title: 'Private Enterprises & Turnkey Mandates',
    desc: 'Single-window design-to-handover civil infrastructure and facility modernization clients.',
  },
];

export function ClientsPage() {
  useDocumentMeta(
    'Our Clients',
    'Sectors served, authorized client partner placeholder slots, and project reference framework at Abhinav Enterprises.'
  );

  return (
    <div>
      <PageHeader
        eyebrow="Partnerships & Client Sectors"
        title="Serving Government, Industrial & Private Infrastructure Leaders"
        description="Structured partner reference slots ready for verified corporate and institutional client logos."
        breadcrumbs={[{ label: 'Company', to: '/about' }, { label: 'Our Clients' }]}
      />

      {/* Sectors Served */}
      <RevealSection className="py-11 sm:py-14 bg-white">
        <div className="site-shell">
          <div className="max-w-2xl mb-10" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green">
              Client Segments
            </p>
            <h2 className="font-display text-3xl font-extrabold text-brand-ink mt-1">
              Industries &amp; Institutions We Build For
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sectorGroups.map((sec) => {
              const Icon = sec.icon;
              return (
                <div
                  key={sec.title}
                  data-reveal
                  className="rounded-xl border border-brand-border bg-brand-canvas p-6 space-y-3"
                >
                  <div className="inline-flex rounded-lg bg-brand-green p-2.5 text-brand-gold">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-brand-ink">{sec.title}</h3>
                  <p className="text-sm text-brand-slate leading-relaxed">{sec.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </RevealSection>

      {/* Client Logo Placeholder Matrix (Zero Fake Brands) */}
      <RevealSection className="py-11 sm:py-14 bg-brand-canvas border-y border-brand-border">
        <div className="site-shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10" data-reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green">
                Client Logo Directory
              </p>
              <h2 className="font-display text-3xl font-extrabold text-brand-ink mt-1">
                Authorized Client Partner Slots
              </h2>
              <p className="mt-2 text-sm text-brand-slate">
                In accordance with brand authenticity standards, no unverified third-party corporate
                trademarks are displayed. Replace slots below with authorized client logos in{' '}
                <code className="font-semibold text-brand-green">src/data/siteData.js</code>.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-green text-white font-bold text-sm px-5 py-3 min-h-[44px] w-fit shrink-0"
            >
              <span>Request Vendor Pre-Qualification</span>
              <ChevronRight className="w-4 h-4 text-brand-gold" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {clientPlaceholders.map((client) => (
              <div
                key={client.id}
                data-reveal
                className="rounded-2xl bg-white border border-brand-border p-6 flex flex-col justify-between gap-5 shadow-2xs"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-md bg-brand-gold-soft px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-green">
                    {client.slotCode}
                  </span>
                  <span className="text-xs font-medium text-brand-muted">Logo Placeholder</span>
                </div>

                <div className="py-5 border-y border-dashed border-brand-border flex items-center justify-center bg-brand-canvas/60 rounded-lg">
                  <span className="font-display text-base font-bold text-brand-green text-center px-4">
                    {client.name}
                  </span>
                </div>

                <div>
                  <p className="text-xs font-bold text-brand-ink">{client.sector}</p>
                  <p className="text-xs text-brand-slate mt-1">{client.engagement}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Testimonial Placeholders */}
      <RevealSection className="py-11 sm:py-14 bg-white">
        <div className="site-shell">
          <div className="max-w-2xl mb-10" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green">
              Client Feedback
            </p>
            <h2 className="font-display text-3xl font-extrabold text-brand-ink mt-1">
              Endorsement Placeholders
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonialPlaceholders.map((item) => (
              <blockquote
                key={item.id}
                data-reveal
                className="rounded-2xl border border-brand-border bg-brand-canvas p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <Quote className="w-6 h-6 text-brand-gold" aria-hidden="true" />
                  <p className="text-sm text-brand-slate leading-relaxed">{item.quote}</p>
                </div>
                <footer className="pt-4 border-t border-brand-border">
                  <p className="text-sm font-bold text-brand-ink">{item.author}</p>
                  <p className="text-xs text-brand-muted">
                    {item.role} &bull; {item.organization}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </RevealSection>

      <InquiryBanner />
    </div>
  );
}
