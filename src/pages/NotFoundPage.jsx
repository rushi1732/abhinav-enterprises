import { Link } from 'react-router-dom';
import { Home, FolderKanban, Briefcase, PhoneCall } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function NotFoundPage() {
  useDocumentMeta(
    'Page Not Found (404)',
    'The requested page could not be found on the Abhinav Enterprises website.'
  );

  return (
    <section className="py-20 sm:py-28 bg-brand-canvas bg-blueprint-grid border-b border-brand-border">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center space-y-6">
        <p className="inline-flex items-center gap-2 rounded-full bg-white border border-brand-border px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-green">
          Error 404 &bull; Site Blueprint Missing
        </p>

        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-brand-ink tracking-tight">
          This Page Does Not Exist
        </h1>

        <p className="text-base sm:text-lg text-brand-slate max-w-xl mx-auto leading-relaxed">
          The URL you visited may have changed or is unavailable. Use the quick links below to
          return to our primary engineering and corporate pages.
        </p>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-green hover:bg-brand-green-dark text-white font-bold text-sm px-6 py-3.5 min-h-[48px] transition-colors"
          >
            <Home className="w-4 h-4 text-brand-gold" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-lg border border-brand-border bg-white hover:border-brand-green text-brand-ink font-semibold text-sm px-5 py-3.5 min-h-[48px] transition-colors"
          >
            <Briefcase className="w-4 h-4 text-brand-gold-dark" aria-hidden="true" />
            <span>Our Services</span>
          </Link>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-lg border border-brand-border bg-white hover:border-brand-green text-brand-ink font-semibold text-sm px-5 py-3.5 min-h-[48px] transition-colors"
          >
            <FolderKanban className="w-4 h-4 text-brand-gold-dark" aria-hidden="true" />
            <span>Projects</span>
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-gold hover:bg-brand-gold-dark text-brand-ink font-bold text-sm px-5 py-3.5 min-h-[48px] transition-colors"
          >
            <PhoneCall className="w-4 h-4" aria-hidden="true" />
            <span>Contact Us</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
