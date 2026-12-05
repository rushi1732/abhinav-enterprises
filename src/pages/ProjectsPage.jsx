import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, MapPin, Filter, Building2 } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { InquiryBanner } from '../components/InquiryBanner';
import { projectsData, projectCategories } from '../data/projects';

const statusOptions = ['All Status', 'Completed', 'Ongoing'];

export function ProjectsPage() {
  useDocumentMeta(
    'Our Projects',
    'Explore completed and ongoing civil construction and infrastructure projects by Abhinav Enterprises across highways, bridges, commercial, industrial, residential, and renovation works.'
  );

  const [selectedCategory, setSelectedCategory] = useState('All Projects');
  const [selectedStatus, setSelectedStatus] = useState('All Status');

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesCat =
        selectedCategory === 'All Projects' || project.category === selectedCategory;
      const matchesStatus =
        selectedStatus === 'All Status' || project.status === selectedStatus;
      return matchesCat && matchesStatus;
    });
  }, [selectedCategory, selectedStatus]);

  return (
    <div>
      <PageHeader
        eyebrow="Engineering Portfolio"
        title="Civil Construction & Infrastructure Projects"
        description="Browse completed and ongoing engineering works across transport corridors, river bridges, industrial facilities, commercial buildings, and urban infrastructure."
        breadcrumbs={[{ label: 'Our Projects' }]}
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="site-shell">
          {/* Editable Source Data Notice */}
          <div className="mb-8 rounded-xl border border-brand-border bg-brand-canvas px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-brand-slate">
            <span>
              <strong>Portfolio Source:</strong> Project entries, images, categories, and statuses
              are easily editable inside{' '}
              <code className="font-semibold text-brand-green">src/data/projects.js</code>.
            </span>
            <span className="font-bold text-brand-green">
              Showing {filteredProjects.length} of {projectsData.length} Entries
            </span>
          </div>

          {/* Filter Bar: Category + Status */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 border-b border-brand-border">
            {/* Category Tabs */}
            <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
              {projectCategories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative rounded-lg px-3.5 py-2.5 text-xs sm:text-sm font-bold min-h-[44px] transition-colors cursor-pointer ${
                      active
                        ? 'bg-brand-green text-white shadow-xs'
                        : 'bg-brand-canvas border border-brand-border text-brand-slate hover:border-brand-green hover:text-brand-green'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="projectCategoryPill"
                        className="absolute inset-x-3 bottom-1 h-0.5 bg-brand-gold rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-2 shrink-0">
              <Filter className="w-4 h-4 text-brand-muted" aria-hidden="true" />
              <div role="group" aria-label="Filter by completion status" className="inline-flex rounded-lg border border-brand-border bg-brand-canvas p-1">
                {statusOptions.map((st) => {
                  const active = selectedStatus === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedStatus(st)}
                      className={`rounded-md px-3 py-1.5 text-xs font-bold min-h-[36px] transition-colors cursor-pointer ${
                        active
                          ? 'bg-brand-gold text-brand-ink shadow-2xs'
                          : 'text-brand-slate hover:text-brand-green'
                      }`}
                    >
                      {st}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Projects Grid */}
          {filteredProjects.length === 0 ? (
            <div className="py-20 text-center space-y-4">
              <Building2 className="w-10 h-10 text-brand-muted mx-auto" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-brand-ink">
                No projects match this filter combination
              </h2>
              <p className="text-sm text-brand-slate">
                Try switching back to &ldquo;All Projects&rdquo; or &ldquo;All Status&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All Projects');
                  setSelectedStatus('All Status');
                }}
                className="inline-flex items-center justify-center rounded-lg bg-brand-green text-white text-sm font-bold px-5 py-2.5 min-h-[44px] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-brand-border bg-white shadow-2xs transition-all duration-300 hover:shadow-lg hover:border-brand-gold"
                >
                  <div>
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
                      <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
                        <span
                          className={`rounded-full px-3 py-1 text-[11px] font-bold shadow-xs ${
                            project.status === 'Completed'
                              ? 'bg-brand-green text-white'
                              : 'bg-brand-gold text-brand-ink'
                          }`}
                        >
                          {project.status}
                        </span>
                      </div>
                    </Link>

                    <div className="p-5 space-y-2">
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-brand-gold-dark">
                        {project.category}
                      </span>
                      <h2 className="font-display text-base font-bold text-brand-ink group-hover:text-brand-green transition-colors leading-snug">
                        <Link to={`/projects/${project.slug}`}>{project.name}</Link>
                      </h2>
                      <p className="inline-flex items-center gap-1.5 text-xs text-brand-muted">
                        <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{project.location}</span>
                      </p>
                      <p className="text-xs sm:text-sm text-brand-slate leading-relaxed pt-1 line-clamp-3">
                        {project.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 bg-brand-canvas/70 border-t border-brand-border flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-brand-muted truncate">
                      {project.contractType}
                    </span>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-brand-green hover:text-brand-gold-dark shrink-0"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <InquiryBanner />
    </div>
  );
}
