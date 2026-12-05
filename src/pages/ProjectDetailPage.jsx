import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  Calendar,
  Building2,
  Wrench,
  ChevronRight,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { InquiryBanner } from '../components/InquiryBanner';
import { projectsData } from '../data/projects';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projectsData.find((p) => p.slug === slug);
  const [selectedImage, setSelectedImage] = useState('');

  const activeImage =
    selectedImage && project?.gallery?.includes(selectedImage)
      ? selectedImage
      : project?.image || '';

  useDocumentMeta(
    project ? project.name : 'Project Not Found',
    project
      ? `${project.name} (${project.category}) — ${project.shortDescription}`
      : 'Requested project reference was not found.'
  );

  if (!project) {
    return (
      <section className="py-24 bg-brand-canvas">
        <div className="mx-auto max-w-3xl px-4 text-center space-y-5">
          <h1 className="font-display text-3xl font-extrabold text-brand-ink">
            Project Entry Not Found
          </h1>
          <p className="text-base text-brand-slate">
            The project reference you requested may have been moved or updated in the portfolio.
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-green text-white font-bold text-sm px-6 py-3 min-h-[46px]"
          >
            <ArrowLeft className="w-4 h-4 text-brand-gold" aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>
        </div>
      </section>
    );
  }

  const relatedProjects = projectsData
    .filter((p) => p.id !== project.id)
    .slice(0, 3);

  return (
    <div>
      {/* Top Breadcrumb & Title Header */}
      <div className="bg-brand-canvas border-b border-brand-border bg-blueprint-grid">
        <div className="site-shell py-10 sm:py-14">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-green hover:text-brand-gold-dark mb-6 min-h-[36px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Our Projects</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span
              className={`rounded-full px-3.5 py-1 text-xs font-bold ${
                project.status === 'Completed'
                  ? 'bg-brand-green text-white'
                  : 'bg-brand-gold text-brand-ink'
              }`}
            >
              {project.status} Project
            </span>
            <span className="rounded-full bg-white border border-brand-border px-3.5 py-1 text-xs font-semibold text-brand-ink">
              {project.category}
            </span>
          </div>

          <h1
            id="page-heading"
            tabIndex={-1}
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-ink max-w-4xl leading-tight"
          >
            {project.name}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-brand-slate max-w-3xl leading-relaxed">
            {project.shortDescription}
          </p>
        </div>
        <div className="h-1.5 w-full bg-brand-gold" aria-hidden="true" />
      </div>

      {/* Main Content + Technical Spec Sidebar */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="site-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Main Visual Gallery & Engineering Details */}
            <div className="lg:col-span-8 space-y-10">
              {/* Interactive Gallery */}
              <div className="space-y-3">
                <div className="overflow-hidden rounded-2xl border border-brand-border bg-brand-surface shadow-sm">
                  <img
                    src={activeImage || project.image}
                    alt={project.name}
                    width={1376}
                    height={768}
                    fetchPriority="high"
                    className="w-full h-auto aspect-[16/10] object-cover"
                  />
                </div>

                {project.gallery && project.gallery.length > 1 && (
                  <div className="grid grid-cols-3 gap-3">
                    {project.gallery.map((imgUrl, idx) => {
                      const selected = (activeImage || project.image) === imgUrl;
                      return (
                        <button
                          key={`${imgUrl}-${idx}`}
                          type="button"
                          onClick={() => setSelectedImage(imgUrl)}
                          aria-label={`View project image ${idx + 1}`}
                          aria-pressed={selected}
                          className={`overflow-hidden rounded-xl border-2 transition-all cursor-pointer ${
                            selected
                              ? 'border-brand-gold ring-2 ring-brand-green/30'
                              : 'border-brand-border opacity-80 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={imgUrl}
                            alt={`${project.name} thumbnail ${idx + 1}`}
                            width={1376}
                            height={768}
                            loading="lazy"
                            className="w-full h-auto aspect-[16/10] object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Project Overview */}
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-extrabold text-brand-ink">
                  Project Engineering Overview
                </h2>
                <p className="text-base text-brand-slate leading-relaxed">{project.overview}</p>
              </div>

              {/* Scope of Work */}
              <div className="rounded-2xl border border-brand-border bg-brand-canvas p-6 sm:p-8 space-y-4">
                <h2 className="font-display text-xl font-bold text-brand-ink">
                  Executed Scope of Work
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {project.scopeOfWork.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-brand-ink"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-brand-green shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Engineering Highlights */}
              <div className="space-y-4">
                <h2 className="font-display text-xl font-bold text-brand-ink">
                  Execution &amp; Quality Highlights
                </h2>
                <ul className="space-y-3">
                  {project.engineeringHighlights.map((hl, i) => (
                    <li
                      key={hl}
                      className="flex items-start gap-3 rounded-xl border border-brand-border p-4 bg-white"
                    >
                      <span className="font-display text-xs font-extrabold rounded-md bg-brand-green text-brand-gold px-2 py-1 shrink-0">
                        0{i + 1}
                      </span>
                      <span className="text-sm text-brand-slate leading-relaxed">{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Technical Specification Card */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div className="rounded-2xl border border-brand-border bg-brand-canvas p-6 space-y-5">
                <h2 className="font-display text-lg font-extrabold text-brand-ink border-b border-brand-border pb-3">
                  Project Specification Sheet
                </h2>

                <dl className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Building2 className="w-4 h-4 text-brand-green shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                        Client / Authority
                      </dt>
                      <dd className="font-semibold text-brand-ink mt-0.5">{project.client}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-brand-green shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                        Location
                      </dt>
                      <dd className="font-semibold text-brand-ink mt-0.5">{project.location}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Wrench className="w-4 h-4 text-brand-green shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                        Contract Model
                      </dt>
                      <dd className="font-semibold text-brand-ink mt-0.5">{project.contractType}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="w-4 h-4 text-brand-green shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                        Execution Timeline
                      </dt>
                      <dd className="font-semibold text-brand-ink mt-0.5">{project.timeline}</dd>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-brand-border">
                    <dt className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                      Project Scale Metric
                    </dt>
                    <dd className="font-semibold text-brand-green mt-0.5">{project.scaleMetric}</dd>
                  </div>
                </dl>

                <Link
                  to={`/contact?service=${encodeURIComponent(project.category)}`}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-gold hover:bg-brand-gold-dark text-brand-ink font-bold text-sm px-5 py-3.5 min-h-[48px] transition-colors"
                >
                  <span>Enquire Similar Project</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="py-14 bg-brand-canvas border-t border-brand-border">
        <div className="site-shell">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl font-extrabold text-brand-ink">
              Other Infrastructure Works
            </h2>
            <Link
              to="/projects"
              className="text-sm font-bold text-brand-green hover:text-brand-gold-dark"
            >
              View All &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProjects.map((rel) => (
              <article
                key={rel.id}
                className="group overflow-hidden rounded-xl border border-brand-border bg-white"
              >
                <Link to={`/projects/${rel.slug}`} className="block aspect-[16/10] overflow-hidden">
                  <img
                    src={rel.image}
                    alt={rel.name}
                    width={1376}
                    height={768}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-brand-gold-dark">{rel.category}</span>
                    <span className="font-bold text-brand-green">{rel.status}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-brand-ink group-hover:text-brand-green">
                    <Link to={`/projects/${rel.slug}`} className="inline-flex items-start gap-1">
                      <span>{rel.name}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    </Link>
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <InquiryBanner />
    </div>
  );
}
