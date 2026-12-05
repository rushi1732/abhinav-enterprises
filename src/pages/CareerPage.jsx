import { useState, useRef } from 'react';
import {
  Briefcase,
  MapPin,
  Clock,
  HardHat,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Send,
  Loader2,
  X,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { RevealSection } from '../components/MotionPrimitives';
import { careerOpenings } from '../data/siteData';
import { submitCorporateForm } from '../services/formSubmission';

const perks = [
  {
    icon: HardHat,
    title: 'Multi-Disciplinary Field Exposure',
    desc: 'Work directly on bridges, highways, industrial plants, and high-rise RCC engineering packages.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero-Harm Workplace Culture',
    desc: 'Structured PPE provisioning, certified site safety briefings, and fair statutory welfare.',
  },
  {
    icon: TrendingUp,
    title: 'Merit-Driven Growth',
    desc: 'Advance from Site Engineer to Project Lead based on execution discipline and engineering ownership.',
  },
];

export function CareerPage() {
  useDocumentMeta(
    'Career',
    'Join Abhinav Enterprises. Explore civil engineering, highway project management, structural design, QS billing, and HSE safety career opportunities.'
  );

  const [selectedRole, setSelectedRole] = useState(careerOpenings[0].title);
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    phone: '',
    experienceYears: '',
    portfolioLink: '',
    coverNote: '',
    _honeypot: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const applicationRef = useRef(null);

  const handleApplyClick = (roleTitle) => {
    setSelectedRole(roleTitle);
    setResult(null);
    applicationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const validateCareerField = (name, value) => {
    const v = value.trim();
    if (name === 'fullName' && v.length < 2) return 'Please enter your full name.';
    if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))
      return 'Enter a valid email address.';
    if (name === 'phone' && !/^[+\d][\d\s-]{7,17}$/.test(v))
      return 'Enter a valid phone number.';
    if (name === 'experienceYears' && !v) return 'Please specify your years of civil/infra experience.';
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      const nextErr = validateCareerField(name, value);
      if (!nextErr) setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const msg = validateCareerField(name, value);
    if (msg) setErrors((prev) => ({ ...prev, [name]: msg }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const required = ['fullName', 'email', 'phone', 'experienceYears'];
    const nextErrors = {};
    for (const k of required) {
      const m = validateCareerField(k, formState[k]);
      if (m) nextErrors[k] = m;
    }
    setErrors(nextErrors);

    const firstBad = required.find((k) => nextErrors[k]);
    if (firstBad) {
      e.currentTarget.querySelector(`[name="${firstBad}"]`)?.focus();
      return;
    }

    try {
      setSubmitting(true);
      const res = await submitCorporateForm(`Career Application: ${selectedRole}`, {
        roleAppliedFor: selectedRole,
        ...formState,
      });
      setResult(res);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Careers & Engineering Talent"
        title="Build Your Civil Engineering Career With Us"
        description="We welcome ambitious civil engineers, quantity surveyors, structural designers, and safety leaders ready to build lasting national infrastructure."
        breadcrumbs={[{ label: 'Career' }]}
      />

      {/* Work Culture */}
      <RevealSection className="py-11 sm:py-14 bg-white">
        <div className="site-shell">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {perks.map((perk) => {
              const Icon = perk.icon;
              return (
                <div
                  key={perk.title}
                  data-reveal
                  className="rounded-xl border border-brand-border bg-brand-canvas p-6 space-y-3"
                >
                  <div className="inline-flex rounded-lg bg-brand-green p-2.5 text-brand-gold">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-lg font-bold text-brand-ink">{perk.title}</h2>
                  <p className="text-sm text-brand-slate leading-relaxed">{perk.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </RevealSection>

      {/* Open Roles List */}
      <RevealSection className="py-11 sm:py-14 bg-brand-canvas border-y border-brand-border">
        <div className="site-shell">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10" data-reveal>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green">
                Open Role Templates
              </p>
              <h2 className="font-display text-3xl font-extrabold text-brand-ink mt-1">
                Current Recruitment Requirements
              </h2>
            </div>
            <p className="text-xs font-medium text-brand-muted">
              Role locations &amp; experience bands are editable in{' '}
              <code className="text-brand-green font-semibold">src/data/siteData.js</code>
            </p>
          </div>

          <div className="space-y-4">
            {careerOpenings.map((job) => (
              <article
                key={job.id}
                data-reveal
                className="rounded-2xl bg-white border border-brand-border p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-colors hover:border-brand-gold"
              >
                <div className="space-y-2 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                    <span className="rounded-md bg-brand-green-soft text-brand-green px-2.5 py-1">
                      {job.department}
                    </span>
                    <span className="rounded-md bg-brand-gold-soft text-brand-ink px-2.5 py-1">
                      {job.type}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-brand-ink">{job.title}</h3>
                  <p className="text-sm text-brand-slate leading-relaxed">{job.summary}</p>
                  <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-semibold text-brand-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-brand-gold-dark" aria-hidden="true" />
                      {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-brand-gold-dark" aria-hidden="true" />
                      {job.experience}
                    </span>
                  </div>
                </div>

                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => handleApplyClick(job.title)}
                    className="inline-flex items-center gap-2 rounded-lg bg-brand-green hover:bg-brand-green-dark text-white font-bold text-sm px-6 py-3 min-h-[46px] transition-colors cursor-pointer"
                  >
                    <Briefcase className="w-4 h-4 text-brand-gold" aria-hidden="true" />
                    <span>Apply for Role</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Career Application Form */}
      <section ref={applicationRef} id="apply-form" className="py-11 sm:py-14 bg-white scroll-mt-24">
        <div className="site-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 rounded-2xl bg-brand-green text-white p-7 sm:p-8 space-y-5 surface-dark">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
                Recruitment Desk
              </p>
              <h2 className="font-display text-2xl font-extrabold">
                Grow With Our Civil Engineering Teams
              </h2>
              <p className="text-sm text-white/80 leading-relaxed">
                Select any open engineering role or apply directly to our talent pool. Qualified
                civil engineers, quantity surveyors, and HSE specialists are reviewed by our
                operations leads.
              </p>
              <ul className="space-y-2.5 text-xs text-white/85 pt-2 border-t border-white/15">
                <li>1. Select target department / role</li>
                <li>2. Share experience &amp; project background</li>
                <li>3. Direct interview coordination from HR desk</li>
              </ul>
            </div>
            <div className="lg:col-span-8 rounded-2xl border border-brand-border bg-brand-canvas p-6 sm:p-10 shadow-2xs">
            <div className="mb-6 pb-5 border-b border-brand-border">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green">
                Direct Candidate Submission
              </p>
              <h2 id="career-form-heading" className="font-display text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
                Submit Your Application
              </h2>
            </div>

            {result ? (
              <div role="status" className="rounded-xl bg-white border border-brand-green/30 p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-brand-green shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold text-brand-green">
                      Reference ID: {result.referenceId}
                    </p>
                    <h3 className="font-display text-lg font-bold text-brand-ink mt-0.5">
                      Application Received for {selectedRole}
                    </h3>
                    <p className="text-sm text-brand-slate mt-1">{result.message}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setResult(null);
                    setFormState({
                      fullName: '',
                      email: '',
                      phone: '',
                      experienceYears: '',
                      portfolioLink: '',
                      coverNote: '',
                      _honeypot: '',
                    });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-brand-border px-4 py-2 text-xs font-bold text-brand-ink hover:bg-brand-canvas cursor-pointer min-h-[40px]"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Submit Another Application</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-labelledby="career-form-heading" className="space-y-5">
                <div className="visually-hidden" aria-hidden="true">
                  <label htmlFor="career-hp">Leave empty</label>
                  <input
                    id="career-hp"
                    name="_honeypot"
                    type="text"
                    tabIndex={-1}
                    value={formState._honeypot}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label htmlFor="career-role" className="block text-sm font-semibold text-brand-ink mb-1.5">
                    Position Applying For
                  </label>
                  <select
                    id="career-role"
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="corp-field rounded-lg px-3.5 py-2.5 w-full"
                  >
                    {careerOpenings.map((job) => (
                      <option key={job.id} value={job.title}>
                        {job.title}
                      </option>
                    ))}
                    <option value="General Civil Engineering Talent Pool">
                      General Civil Engineering Talent Pool
                    </option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="career-name" className="block text-sm font-semibold text-brand-ink mb-1.5">
                      Full Name <span className="text-danger">*</span>
                    </label>
                    <input
                      id="career-name"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={formState.fullName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={errors.fullName ? 'true' : 'false'}
                      aria-describedby={errors.fullName ? 'career-name-err' : undefined}
                      className={`corp-field rounded-lg px-3.5 py-2.5 w-full ${
                        errors.fullName ? 'user-invalid-fallback' : ''
                      }`}
                    />
                    {errors.fullName && (
                      <p id="career-name-err" className="text-xs text-danger mt-1 inline-flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="career-email" className="block text-sm font-semibold text-brand-ink mb-1.5">
                      Email Address <span className="text-danger">*</span>
                    </label>
                    <input
                      id="career-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formState.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={errors.email ? 'true' : 'false'}
                      aria-describedby={errors.email ? 'career-email-err' : undefined}
                      className={`corp-field rounded-lg px-3.5 py-2.5 w-full ${
                        errors.email ? 'user-invalid-fallback' : ''
                      }`}
                    />
                    {errors.email && (
                      <p id="career-email-err" className="text-xs text-danger mt-1 inline-flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="career-phone" className="block text-sm font-semibold text-brand-ink mb-1.5">
                      Phone Number <span className="text-danger">*</span>
                    </label>
                    <input
                      id="career-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={formState.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={errors.phone ? 'true' : 'false'}
                      aria-describedby={errors.phone ? 'career-phone-err' : undefined}
                      className={`corp-field rounded-lg px-3.5 py-2.5 w-full ${
                        errors.phone ? 'user-invalid-fallback' : ''
                      }`}
                    />
                    {errors.phone && (
                      <p id="career-phone-err" className="text-xs text-danger mt-1 inline-flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="career-exp" className="block text-sm font-semibold text-brand-ink mb-1.5">
                      Years of Experience <span className="text-danger">*</span>
                    </label>
                    <input
                      id="career-exp"
                      name="experienceYears"
                      type="text"
                      required
                      value={formState.experienceYears}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={errors.experienceYears ? 'true' : 'false'}
                      aria-describedby={errors.experienceYears ? 'career-exp-err' : undefined}
                      placeholder="e.g. 5 Years (B.E. Civil)"
                      className={`corp-field rounded-lg px-3.5 py-2.5 w-full ${
                        errors.experienceYears ? 'user-invalid-fallback' : ''
                      }`}
                    />
                    {errors.experienceYears && (
                      <p id="career-exp-err" className="text-xs text-danger mt-1 inline-flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        {errors.experienceYears}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="career-portfolio" className="block text-sm font-semibold text-brand-ink mb-1.5">
                    Resume / LinkedIn / Google Drive CV Link
                  </label>
                  <input
                    id="career-portfolio"
                    name="portfolioLink"
                    type="url"
                    value={formState.portfolioLink}
                    onChange={handleChange}
                    placeholder="https://..."
                    className="corp-field rounded-lg px-3.5 py-2.5 w-full"
                  />
                </div>

                <div>
                  <label htmlFor="career-note" className="block text-sm font-semibold text-brand-ink mb-1.5">
                    Key Projects Handled &amp; Qualifications
                  </label>
                  <textarea
                    id="career-note"
                    name="coverNote"
                    rows={3}
                    value={formState.coverNote}
                    onChange={handleChange}
                    placeholder="Highlight your civil execution background, degree/diploma, and notice period..."
                    className="corp-field rounded-lg px-3.5 py-3 w-full"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-green hover:bg-brand-green-dark disabled:opacity-70 text-white font-bold text-sm px-6 py-3.5 min-h-[48px] transition-colors cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-brand-gold" aria-hidden="true" />
                      <span>Submitting Application...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Candidate Application</span>
                      <Send className="w-4 h-4 text-brand-gold" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
          </div>
        </div>
      </section>
    </div>
  );
}
