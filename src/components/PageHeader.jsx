import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/**
 * Reusable inner-page architectural banner matching white + forest green + gold styling.
 */
export function PageHeader({ eyebrow, title, description, breadcrumbs = [] }) {
  return (
    <div className="relative overflow-hidden bg-brand-canvas border-b border-brand-border bg-blueprint-grid">
      <div className="site-shell py-9 sm:py-12">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-brand-muted">
              <li>
                <Link to="/" className="hover:text-brand-green transition-colors">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb, idx) => (
                <li key={crumb.label} className="inline-flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-brand-gold-dark" aria-hidden="true" />
                  {crumb.to && idx < breadcrumbs.length - 1 ? (
                    <Link to={crumb.to} className="hover:text-brand-green transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-brand-green" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="max-w-3xl">
          {eyebrow && (
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-green mb-3">
              <span className="inline-block w-6 h-0.5 bg-brand-gold" aria-hidden="true" />
              <span>{eyebrow}</span>
            </p>
          )}
          <h1
            id="page-heading"
            tabIndex={-1}
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-ink tracking-tight leading-[1.14]"
          >
            {title}
          </h1>
          {description && (
            <p className="mt-3 text-sm sm:text-base text-brand-slate leading-relaxed max-w-2xl">
              {description}
            </p>
          )}
        </div>
      </div>

      {/* Signature thin bottom golden accent rule */}
      <div className="h-1.5 w-full bg-brand-gold" aria-hidden="true" />
    </div>
  );
}
