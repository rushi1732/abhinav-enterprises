import { useState, useRef } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Send,
  Loader2,
  Mail,
  RotateCcw,
} from 'lucide-react';
import { servicesData } from '../data/services';
import { submitCorporateForm } from '../services/formSubmission';

const initialValues = {
  fullName: '',
  company: '',
  email: '',
  phone: '',
  serviceInterest: '',
  location: '',
  message: '',
  _honeypot: '',
};

function validateField(name, value) {
  const trimmed = value.trim();
  switch (name) {
    case 'fullName':
      if (!trimmed) return 'Please enter your full name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters.';
      return '';
    case 'email':
      if (!trimmed) return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
        return 'Enter an email address in the format name@company.com.';
      }
      return '';
    case 'phone':
      if (!trimmed) return 'Please enter your contact phone number.';
      if (!/^[+\d][\d\s-]{7,17}$/.test(trimmed)) {
        return 'Enter a valid phone number with 8 to 15 digits.';
      }
      return '';
    case 'serviceInterest':
      if (!trimmed) return 'Please choose a service or inquiry category.';
      return '';
    case 'message':
      if (!trimmed) return 'Please share your project requirements or inquiry details.';
      if (trimmed.length < 15) return 'Please enter at least 15 characters describing your scope.';
      return '';
    default:
      return '';
  }
}

/**
 * Accessible corporate inquiry form following Modern Web Guidance:
 * - Validates on blur (once edited) and clears on input as soon as fixed.
 * - Focuses the first invalid control on failed submit.
 * - Uses dynamic aria-describedby + single polite live region announcement.
 */
export function ContactFormWidget({ preselectedService = '' }) {
  const [values, setValues] = useState({
    ...initialValues,
    serviceInterest: preselectedService || '',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submissionResult, setSubmissionResult] = useState(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  const formRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const nextErr = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: nextErr }));
    } else if (errors[name]) {
      // Clear error immediately during active typing once resolved
      const nextErr = validateField(name, value);
      if (!nextErr) {
        setErrors((prev) => ({ ...prev, [name]: '' }));
      }
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (name === '_honeypot') return;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
    if (fieldError) {
      setLiveAnnouncement(`${name}: ${fieldError}`);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const fieldsToCheck = ['fullName', 'email', 'phone', 'serviceInterest', 'message'];
    const nextErrors = {};
    const nextTouched = {};

    for (const key of fieldsToCheck) {
      nextTouched[key] = true;
      const msg = validateField(key, values[key]);
      if (msg) nextErrors[key] = msg;
    }

    setTouched((prev) => ({ ...prev, ...nextTouched }));
    setErrors(nextErrors);

    const firstInvalidKey = fieldsToCheck.find((k) => nextErrors[k]);
    if (firstInvalidKey) {
      const target = formRef.current?.querySelector(`[name="${firstInvalidKey}"]`);
      target?.focus();
      setLiveAnnouncement(`Form has validation errors. ${nextErrors[firstInvalidKey]}`);
      return;
    }

    try {
      setSubmitting(true);
      const res = await submitCorporateForm('Project / Corporate Inquiry', values);
      setSubmissionResult(res);
      setLiveAnnouncement(`Inquiry submitted. Reference ID ${res.referenceId}.`);
    } catch (err) {
      const msg = err?.message || 'Unable to submit right now. Please try again.';
      setSubmitError(msg);
      setLiveAnnouncement(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setSubmitError('');
    setSubmissionResult(null);
    setLiveAnnouncement('Inquiry form cleared.');
  };

  if (submissionResult) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-brand-green/25 bg-brand-green-soft/60 p-6 sm:p-8 space-y-5"
      >
        <div className="flex items-start gap-4">
          <div className="rounded-full bg-brand-green p-2.5 text-white shrink-0">
            <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-green">
              Reference ID: {submissionResult.referenceId}
            </p>
            <h3 className="font-display text-xl font-bold text-brand-ink">
              Project Inquiry Recorded
            </h3>
            <p className="text-sm text-brand-slate leading-relaxed">{submissionResult.message}</p>
          </div>
        </div>

        <div className="rounded-xl bg-white border border-brand-border p-4 text-xs text-brand-slate space-y-1.5">
          <p>
            <strong className="text-brand-ink">Applicant:</strong> {values.fullName}
          </p>
          <p>
            <strong className="text-brand-ink">Service Scope:</strong> {values.serviceInterest}
          </p>
          <p>
            <strong className="text-brand-ink">Email:</strong> {values.email}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {submissionResult.mailtoHref && (
            <a
              href={submissionResult.mailtoHref}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-green hover:bg-brand-green-dark text-white text-sm font-semibold px-5 py-3 min-h-[44px] transition-colors"
            >
              <Mail className="w-4 h-4 text-brand-gold" aria-hidden="true" />
              <span>Open in Email Client</span>
            </a>
          )}
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center gap-2 rounded-lg border border-brand-border bg-white hover:bg-brand-canvas text-brand-ink text-sm font-semibold px-4 py-3 min-h-[44px] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Submit Another Inquiry</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-form-heading"
      className="space-y-5"
    >
      {/* Centralized polite screen-reader announcer */}
      <div aria-live="polite" className="visually-hidden">
        {liveAnnouncement}
      </div>

      {/* Anti-spam honeypot hidden from assistive tech */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="contact-website-field">Leave blank</label>
        <input
          id="contact-website-field"
          name="_honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values._honeypot}
          onChange={handleChange}
        />
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-danger/30 bg-danger-soft px-4 py-3 text-sm text-danger"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="fullName" className="text-sm font-semibold text-brand-ink">
            Full Name <span className="text-danger" aria-hidden="true">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            enterKeyHint="next"
            value={values.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errors.fullName ? 'true' : 'false'}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            className={`corp-field rounded-lg px-3.5 py-2.5 w-full ${
              errors.fullName ? 'user-invalid-fallback' : ''
            }`}
            placeholder="e.g. Rajesh Sharma"
          />
          {errors.fullName && (
            <p id="fullName-error" className="inline-flex items-center gap-1.5 text-xs font-medium text-danger mt-0.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        {/* Organization / Company */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="company" className="text-sm font-semibold text-brand-ink">
            Company / Organization
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            enterKeyHint="next"
            value={values.company}
            onChange={handleChange}
            className="corp-field rounded-lg px-3.5 py-2.5 w-full"
            placeholder="Optional company or authority name"
          />
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-semibold text-brand-ink">
            Email Address <span className="text-danger" aria-hidden="true">*</span>
          </label>
          <span id="email-hint" className="text-xs text-brand-muted">
            Format: name@company.com
          </span>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'email-hint email-error' : 'email-hint'}
            className={`corp-field rounded-lg px-3.5 py-2.5 w-full ${
              errors.email ? 'user-invalid-fallback' : ''
            }`}
            placeholder="you@organization.com"
          />
          {errors.email && (
            <p id="email-error" className="inline-flex items-center gap-1.5 text-xs font-medium text-danger mt-0.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        {/* Phone */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="phone" className="text-sm font-semibold text-brand-ink">
            Phone / Mobile Number <span className="text-danger" aria-hidden="true">*</span>
          </label>
          <span id="phone-hint" className="text-xs text-brand-muted">
            Include country/area code if outside India
          </span>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            enterKeyHint="next"
            value={values.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errors.phone ? 'true' : 'false'}
            aria-describedby={errors.phone ? 'phone-hint phone-error' : 'phone-hint'}
            className={`corp-field rounded-lg px-3.5 py-2.5 w-full ${
              errors.phone ? 'user-invalid-fallback' : ''
            }`}
            placeholder="+91 98XXX XXXXX"
          />
          {errors.phone && (
            <p id="phone-error" className="inline-flex items-center gap-1.5 text-xs font-medium text-danger mt-0.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        {/* Service Category */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="serviceInterest" className="text-sm font-semibold text-brand-ink">
            Project / Service Category <span className="text-danger" aria-hidden="true">*</span>
          </label>
          <select
            id="serviceInterest"
            name="serviceInterest"
            required
            value={values.serviceInterest}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errors.serviceInterest ? 'true' : 'false'}
            aria-describedby={errors.serviceInterest ? 'serviceInterest-error' : undefined}
            className={`corp-field rounded-lg px-3.5 py-2.5 w-full ${
              errors.serviceInterest ? 'user-invalid-fallback' : ''
            }`}
          >
            <option value="">Select a construction / EPC service</option>
            {servicesData.map((srv) => (
              <option key={srv.id} value={srv.title}>
                {srv.title}
              </option>
            ))}
            <option value="Tender / Joint Venture Inquiry">Tender / Joint Venture Inquiry</option>
            <option value="General Corporate Inquiry">General Corporate Inquiry</option>
          </select>
          {errors.serviceInterest && (
            <p
              id="serviceInterest-error"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-danger mt-0.5"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.serviceInterest}</span>
            </p>
          )}
        </div>

        {/* Project Location */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="location" className="text-sm font-semibold text-brand-ink">
            Project City / State
          </label>
          <input
            id="location"
            name="location"
            type="text"
            enterKeyHint="next"
            value={values.location}
            onChange={handleChange}
            className="corp-field rounded-lg px-3.5 py-2.5 w-full"
            placeholder="e.g. Pune, Maharashtra"
          />
        </div>
      </div>

      {/* Project Scope / Message */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-sm font-semibold text-brand-ink">
          Project Scope &amp; Inquiry Details <span className="text-danger" aria-hidden="true">*</span>
        </label>
        <span id="message-hint" className="text-xs text-brand-muted">
          Mention estimated built-up area, road/bridge length, tender stage, or target schedule.
        </span>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={errors.message ? 'true' : 'false'}
          aria-describedby={errors.message ? 'message-hint message-error' : 'message-hint'}
          className={`corp-field rounded-lg px-3.5 py-3 w-full resize-y ${
            errors.message ? 'user-invalid-fallback' : ''
          }`}
          placeholder="Outline your project scope, location, and expected timeline..."
        />
        {errors.message && (
          <p id="message-error" className="inline-flex items-center gap-1.5 text-xs font-medium text-danger mt-0.5">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-brand-muted">
          Your inquiry details remain confidential and are routed strictly to our engineering estimation desk.
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-brand-green hover:bg-brand-green-dark disabled:opacity-70 text-white font-bold text-sm px-7 py-3.5 min-h-[48px] shadow-sm transition-all cursor-pointer shrink-0"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-brand-gold" aria-hidden="true" />
              <span>Submitting Inquiry...</span>
            </>
          ) : (
            <>
              <span>Submit Project Inquiry</span>
              <Send className="w-4 h-4 text-brand-gold" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
