import { useSearchParams } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { ContactFormWidget } from '../components/ContactFormWidget';
import { siteConfig } from '../data/siteData';

export function ContactPage() {
  useDocumentMeta(
    'Contact Us',
    'Connect with Abhinav Enterprises for civil construction tenders, infrastructure EPC estimates, turnkey project consultations, and general contracting inquiries.'
  );

  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.contact.whatsappDefaultMessage
  )}`;

  return (
    <div>
      <PageHeader
        eyebrow="Project & Tender Desk"
        title="Contact Abhinav Enterprises"
        description="Submit your project requirements, tender invitation, or civil consultation inquiry. Office contact details and map coordinates can be customized in src/data/siteData.js."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="py-11 sm:py-14 bg-white">
        <div className="site-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Sidebar: Corporate Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-brand-green text-white p-7 sm:p-8 space-y-6 surface-dark">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
                    Direct Communication
                  </p>
                  <h2 className="font-display text-2xl font-extrabold mt-1">
                    Corporate &amp; Estimation Desk
                  </h2>
                </div>

                <ul className="space-y-5 text-sm">
                  <li className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-white">{siteConfig.contact.officeTitle}</p>
                      <p className="text-white/80 mt-0.5 leading-relaxed">
                        {siteConfig.contact.addressLine1}
                        <br />
                        {siteConfig.contact.addressLine2}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-white">Telephone</p>
                      <a
                        href={siteConfig.contact.phoneHref}
                        className="text-white/85 hover:text-brand-gold transition-colors block mt-0.5"
                      >
                        {siteConfig.contact.phoneDisplay}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <Mail className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-white">Project &amp; Tender Email</p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="text-white/85 hover:text-brand-gold transition-colors block mt-0.5 break-all"
                      >
                        {siteConfig.contact.email}
                      </a>
                      <a
                        href={`mailto:${siteConfig.contact.tenderEmail}`}
                        className="text-white/75 hover:text-brand-gold transition-colors block mt-0.5 text-xs break-all"
                      >
                        {siteConfig.contact.tenderEmail}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-white">Working Hours</p>
                      <p className="text-white/80 mt-0.5">{siteConfig.contact.workingHours}</p>
                    </div>
                  </li>
                </ul>

                <div className="pt-2 border-t border-white/15">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm px-5 py-3.5 min-h-[48px] transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    <span>Connect via WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Validated Inquiry Form */}
            <div className="lg:col-span-7 rounded-2xl border border-brand-border bg-brand-canvas p-6 sm:p-8 lg:p-10 shadow-2xs">
              <div className="mb-6 pb-4 border-b border-brand-border">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green">
                  Request Proposal or Consultation
                </p>
                <h2
                  id="contact-form-heading"
                  className="font-display text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1"
                >
                  Send Project Inquiry
                </h2>
              </div>

              <ContactFormWidget preselectedService={preselectedService} />
            </div>
          </div>

          {/* Google Maps Integration */}
          <div className="mt-14 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-brand-ink">
                  Office Location Map (Placeholder Pin)
                </h2>
                <p className="text-xs text-brand-muted mt-0.5">
                  Update the Google Maps embed address inside{' '}
                  <code className="font-semibold text-brand-green">src/data/siteData.js</code>.
                </p>
              </div>
              <a
                href={siteConfig.contact.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-green hover:text-brand-gold-dark w-fit"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="overflow-hidden rounded-2xl border border-brand-border bg-brand-canvas shadow-sm">
              <iframe
                title="Abhinav Enterprises Office Location Map"
                src={siteConfig.contact.googleMapsEmbedUrl}
                width="1200"
                height="420"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[320px] sm:h-[400px] border-0 block"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
