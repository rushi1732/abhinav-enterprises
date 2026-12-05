import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { ServiceIcon } from '../components/ServiceIcon';
import { InquiryBanner } from '../components/InquiryBanner';
import { servicesData, serviceCategories } from '../data/services';

export function ServicesPage() {
  useDocumentMeta(
    'Our Services',
    'Complete 12 civil construction and infrastructure services by Abhinav Enterprises: Residential, Commercial, Industrial, Road, Bridge, Highway, Civil Engineering, Renovation, Turnkey & General Contracting.'
  );

  const [selectedCategory, setSelectedCategory] = useState('All Services');

  const visibleServices =
    selectedCategory === 'All Services'
      ? servicesData
      : servicesData.filter((s) => s.category === selectedCategory);

  return (
    <div>
      <PageHeader
        eyebrow="12 Specialized Divisions"
        title="Civil Construction & Infrastructure Services"
        description="End-to-end civil contracting, transport infrastructure, industrial construction, structural renovation, and turnkey EPC delivery tailored to public and private mandates."
        breadcrumbs={[{ label: 'Expertise', to: '/expertise' }, { label: 'Our Services' }]}
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="site-shell">
          {/* Category Filter + Quick Count */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-brand-border">
            <div role="tablist" aria-label="Service categories" className="flex flex-wrap gap-2">
              {serviceCategories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-lg px-4 py-2.5 text-xs sm:text-sm font-bold min-h-[44px] transition-colors cursor-pointer ${
                      active
                        ? 'bg-brand-green text-white'
                        : 'bg-brand-canvas border border-brand-border text-brand-slate hover:border-brand-green'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">
              Showing {visibleServices.length} of {servicesData.length} Services
            </p>
          </div>

          {/* Editorial Alternating Service Rows */}
          <div className="divide-y divide-brand-border">
            {visibleServices.map((srv, index) => {
              const isReversed = index % 2 === 1;
              return (
                <article
                  key={srv.id}
                  id={srv.slug}
                  className="py-9 sm:py-11 scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center"
                >
                  <div className={`lg:col-span-4 ${isReversed ? 'lg:order-2' : ''}`}>
                    <div className="relative overflow-hidden rounded-2xl border border-brand-border shadow-sm bg-brand-surface">
                      <img
                        src={srv.image}
                        alt={srv.title}
                        width={1376}
                        height={768}
                        loading={index === 0 ? 'eager' : 'lazy'}
                        className="w-full h-auto aspect-[16/10] object-cover"
                      />
                      <span className="absolute top-4 left-4 rounded-md bg-brand-green px-3 py-1 font-display text-xs font-extrabold tracking-widest text-brand-gold">
                        SERVICE {srv.number}
                      </span>
                    </div>
                  </div>

                  <div className={`lg:col-span-8 space-y-4 ${isReversed ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-brand-green-soft p-2.5 text-brand-green">
                        <ServiceIcon name={srv.iconName} className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-widest text-brand-gold-dark">
                        {srv.category}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-ink">
                      {srv.title}
                    </h2>

                    <p className="text-base text-brand-slate leading-relaxed">
                      {srv.fullDescription}
                    </p>

                    <div className="rounded-xl bg-brand-canvas border border-brand-border p-5 space-y-3">
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-green">
                        Key Scope &amp; Deliverables
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {srv.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm font-medium text-brand-ink"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-brand-green shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <p className="text-xs font-semibold text-brand-muted">
                        Standard Alignment:{' '}
                        <span className="text-brand-ink font-bold">{srv.standards}</span>
                      </p>

                      <Link
                        to={`/contact?service=${encodeURIComponent(srv.title)}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-brand-gold hover:bg-brand-gold-dark text-brand-ink font-bold text-sm px-5 py-2.5 min-h-[44px] transition-colors"
                      >
                        <span>Enquire About {srv.title}</span>
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <InquiryBanner />
    </div>
  );
}
