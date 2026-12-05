import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  Share2,
  Globe,
  Clock,
  ChevronRight,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { siteConfig } from '../data/siteData';
import { servicesData } from '../data/services';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const featuredServices = servicesData.slice(0, 6);

  return (
    <footer className="surface-dark bg-brand-green text-white border-t-4 border-brand-gold">
      <div className="site-shell pt-11 pb-7">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-white/15">
          {/* Column 1: Brand & Overview */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="dark" />
            <p className="text-sm text-white/80 leading-relaxed max-w-sm">
              {siteConfig.shortName} is a civil construction and infrastructure EPC enterprise
              executing residential, commercial, industrial, road, bridge, highway, and turnkey
              engineering projects with disciplined quality and safety governance.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {siteConfig.socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.name} (Placeholder link)`}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/5 px-3 py-2 text-xs font-medium text-white/90 hover:border-brand-gold hover:text-brand-gold transition-colors min-h-[40px]"
                >
                  {social.name === 'LinkedIn' ? (
                    <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{social.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Corporate Links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-4">
              Company
            </h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Our Expertise', to: '/expertise' },
                { label: 'Our Clients', to: '/clients' },
                { label: 'Certifications', to: '/certifications' },
                { label: 'Career', to: '/career' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1.5 text-white/80 hover:text-brand-gold transition-colors py-0.5"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-brand-gold/70" aria-hidden="true" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Core Services */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-4">
              Key Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              {featuredServices.map((srv) => (
                <li key={srv.id}>
                  <Link
                    to={`/services#${srv.slug}`}
                    className="inline-flex items-center gap-1.5 text-white/80 hover:text-brand-gold transition-colors py-0.5"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-brand-gold/70" aria-hidden="true" />
                    <span>{srv.title}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1 text-brand-gold font-semibold hover:underline pt-1"
                >
                  <span>View All 12 Services</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Office Placeholders */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-4">
              Corporate Office
            </h2>
            <ul className="space-y-3.5 text-sm text-white/85">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <span className="block font-semibold text-white">
                    {siteConfig.contact.officeTitle}
                  </span>
                  <span className="block text-xs text-white/75 mt-0.5">
                    {siteConfig.contact.addressLine1}
                    <br />
                    {siteConfig.contact.addressLine2}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-gold shrink-0" aria-hidden="true" />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="hover:text-brand-gold transition-colors"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-gold shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-brand-gold transition-colors break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-brand-gold shrink-0" aria-hidden="true" />
                <span className="text-xs text-white/75">{siteConfig.contact.workingHours}</span>
              </li>
            </ul>

            <div className="pt-2">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-gold hover:bg-brand-gold-dark text-brand-ink font-bold text-xs px-4 py-2.5 min-h-[42px] transition-colors"
              >
                <span>Explore Project Portfolio</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/70">
          <p>
            &copy; {CURRENT_YEAR} {siteConfig.companyName}. All rights reserved. Placeholder contact
            and metric slots are marked for client verification.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/projects" className="hover:text-brand-gold transition-colors">
              Projects
            </Link>
            <Link to="/certifications" className="hover:text-brand-gold transition-colors">
              Compliance
            </Link>
            <Link to="/contact" className="hover:text-brand-gold transition-colors">
              Tenders &amp; Inquiries
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
