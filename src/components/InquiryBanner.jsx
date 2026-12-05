import { Link } from 'react-router-dom';
import { ChevronRight, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteData';

/**
 * Reusable high-impact corporate Call-To-Action band.
 */
export function InquiryBanner({
  eyebrow = 'PROJECT & TENDER INQUIRIES',
  headline = 'Ready to Discuss Your Next Civil or Infrastructure Project?',
  copy = 'Connect with the Abhinav Enterprises engineering and contracting team for BOQ estimation, turnkey execution timelines, and project consultations.',
}) {
  return (
    <section className="surface-dark relative overflow-hidden bg-brand-green bg-blueprint-grid-dark text-white">
      <div className="site-shell py-11 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
              <span className="inline-block w-6 h-0.5 bg-brand-gold" aria-hidden="true" />
              <span>{eyebrow}</span>
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              {headline}
            </h2>
            <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">{copy}</p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:justify-end">
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-brand-gold hover:bg-brand-gold-dark text-brand-ink font-bold text-sm px-6 py-3.5 min-h-[48px] transition-colors"
            >
              <span>Request a Quote</span>
              <ChevronRight
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/5 hover:bg-white/15 text-white font-semibold text-sm px-5 py-3.5 min-h-[48px] transition-colors"
            >
              <Phone className="w-4 h-4 text-brand-gold" aria-hidden="true" />
              <span>Call Desk</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
