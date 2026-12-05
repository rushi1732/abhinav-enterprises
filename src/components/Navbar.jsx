import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Phone,
  Building2,
  Award,
  Users,
  Compass,
  Briefcase,
  FolderKanban,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { siteConfig } from '../data/siteData';

const companyLinks = [
  { label: 'About Us', to: '/about', desc: 'Company vision, leadership & EPC engineering ethos', icon: Building2 },
  { label: 'Our Clients', to: '/clients', desc: 'Sectors served, partner slots & client feedback', icon: Users },
  { label: 'Certifications', to: '/certifications', desc: 'ISO standards, statutory & QA/QC compliance', icon: Award },
];

const expertiseLinks = [
  { label: 'Our Expertise', to: '/expertise', desc: 'Engineering disciplines, BIM & equipment fleet', icon: Compass },
  { label: 'Our Services', to: '/services', desc: 'All 12 civil, highway, bridge & turnkey services', icon: Briefcase },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [menuState, setMenuState] = useState(null); // { key: 'company' | 'expertise', path: string } | null
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef(null);
  const dialogRef = useRef(null);
  const closeTimerRef = useRef(null);

  const openMenu = menuState?.path === pathname ? menuState.key : null;
  const isHome = pathname === '/';
  const isTransparent = isHome && !scrolled;
  const isCompanyActive = ['/about', '/clients', '/certifications'].includes(pathname);
  const isExpertiseActive = ['/expertise', '/services'].includes(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuState(null);
      }
    };
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMenuState(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handleClickOutside);
    };
  }, []);

  const openMobileDrawer = () => {
    setDrawerOpen(true);
    dialogRef.current?.showModal();
  };

  const closeMobileDrawer = () => {
    dialogRef.current?.close();
    setDrawerOpen(false);
  };

  const handleMouseEnter = (key) => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    clearTimeout(closeTimerRef.current);
    setMenuState({ key, path: pathname });
  };

  const handleMouseLeave = () => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    closeTimerRef.current = setTimeout(() => setMenuState(null), 160);
  };

  const toggleDropdown = (key) => {
    setMenuState((prev) =>
      prev?.key === key && prev?.path === pathname ? null : { key, path: pathname }
    );
  };

  const navLinkClass = ({ isActive }) => {
    if (isTransparent) {
      return `relative inline-flex items-center gap-1 px-2.5 py-1.5 text-sm font-semibold transition-colors rounded-md ${
        isActive
          ? 'text-white after:absolute after:left-2.5 after:right-2.5 after:bottom-0.5 after:h-0.5 after:bg-brand-gold after:rounded-full'
          : 'text-white/90 hover:text-brand-gold hover:bg-white/10'
      }`;
    }
    return `relative inline-flex items-center gap-1 px-2.5 py-1.5 text-sm font-semibold transition-colors rounded-md ${
      isActive
        ? 'text-brand-green after:absolute after:left-2.5 after:right-2.5 after:bottom-0.5 after:h-0.5 after:bg-brand-gold after:rounded-full'
        : 'text-brand-slate hover:text-brand-green hover:bg-brand-canvas'
    }`;
  };

  return (
    <header
      ref={headerRef}
      className={`${isHome ? 'fixed top-0 inset-x-0' : 'sticky top-0'} z-40 w-full transition-all duration-300 ${
        isTransparent
          ? 'bg-transparent border-b border-white/15 text-white'
          : 'bg-white/95 backdrop-blur-md border-b border-brand-border shadow-sm text-brand-ink'
      }`}
    >
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <div className="site-shell">
        <div className="flex h-[68px] items-center justify-between gap-4">
          {/* Left: Brand Logo */}
          <div className="shrink-0">
            <BrandLogo variant={isTransparent ? 'dark' : 'light'} />
          </div>

          {/* Center: Single semantic primary nav on desktop */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
            <ul className="flex items-center gap-1">
              <li>
                <NavLink to="/" end className={navLinkClass}>
                  Home
                </NavLink>
              </li>

              {/* Company Dropdown */}
              <li
                className="relative"
                onMouseEnter={() => handleMouseEnter('company')}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  aria-expanded={openMenu === 'company'}
                  aria-controls="company-dropdown"
                  onClick={() => toggleDropdown('company')}
                  className={`relative inline-flex items-center gap-1 px-2.5 py-1.5 text-sm font-semibold transition-colors rounded-md cursor-pointer ${
                    isTransparent
                      ? isCompanyActive
                        ? 'text-white after:absolute after:left-2.5 after:right-2.5 after:bottom-0.5 after:h-0.5 after:bg-brand-gold after:rounded-full'
                        : 'text-white/90 hover:text-brand-gold hover:bg-white/10'
                      : isCompanyActive
                        ? 'text-brand-green after:absolute after:left-2.5 after:right-2.5 after:bottom-0.5 after:h-0.5 after:bg-brand-gold after:rounded-full'
                        : 'text-brand-slate hover:text-brand-green hover:bg-brand-canvas'
                  }`}
                >
                  <span>Company</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      openMenu === 'company' ? 'rotate-180 text-brand-gold-dark' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {openMenu === 'company' && (
                  <div
                    id="company-dropdown"
                    className="absolute left-0 top-full mt-2 w-72 rounded-xl bg-white border border-brand-border shadow-xl p-2 z-50"
                  >
                    <ul className="space-y-1">
                      {companyLinks.map((item) => {
                        const Icon = item.icon;
                        return (
                          <li key={item.to}>
                            <NavLink
                              to={item.to}
                              onClick={() => setMenuState(null)}
                              className={({ isActive }) =>
                                `flex items-start gap-3 rounded-lg p-3 transition-colors ${
                                  isActive
                                    ? 'bg-brand-green-soft text-brand-green'
                                    : 'hover:bg-brand-canvas text-brand-ink'
                                }`
                              }
                            >
                              <Icon className="w-5 h-5 text-brand-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                              <span>
                                <span className="block text-sm font-bold">{item.label}</span>
                                <span className="block text-xs text-brand-muted mt-0.5">{item.desc}</span>
                              </span>
                            </NavLink>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </li>

              {/* Expertise Dropdown */}
              <li
                className="relative"
                onMouseEnter={() => handleMouseEnter('expertise')}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  aria-expanded={openMenu === 'expertise'}
                  aria-controls="expertise-dropdown"
                  onClick={() => toggleDropdown('expertise')}
                  className={`relative inline-flex items-center gap-1 px-2.5 py-1.5 text-sm font-semibold transition-colors rounded-md cursor-pointer ${
                    isTransparent
                      ? isExpertiseActive
                        ? 'text-white after:absolute after:left-2.5 after:right-2.5 after:bottom-0.5 after:h-0.5 after:bg-brand-gold after:rounded-full'
                        : 'text-white/90 hover:text-brand-gold hover:bg-white/10'
                      : isExpertiseActive
                        ? 'text-brand-green after:absolute after:left-2.5 after:right-2.5 after:bottom-0.5 after:h-0.5 after:bg-brand-gold after:rounded-full'
                        : 'text-brand-slate hover:text-brand-green hover:bg-brand-canvas'
                  }`}
                >
                  <span>Expertise</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      openMenu === 'expertise' ? 'rotate-180 text-brand-gold-dark' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {openMenu === 'expertise' && (
                  <div
                    id="expertise-dropdown"
                    className="absolute left-0 top-full mt-2 w-72 rounded-xl bg-white border border-brand-border shadow-xl p-2 z-50"
                  >
                    <ul className="space-y-1">
                      {expertiseLinks.map((item) => {
                        const Icon = item.icon;
                        return (
                          <li key={item.to}>
                            <NavLink
                              to={item.to}
                              onClick={() => setMenuState(null)}
                              className={({ isActive }) =>
                                `flex items-start gap-3 rounded-lg p-3 transition-colors ${
                                  isActive
                                    ? 'bg-brand-green-soft text-brand-green'
                                    : 'hover:bg-brand-canvas text-brand-ink'
                                }`
                              }
                            >
                              <Icon className="w-5 h-5 text-brand-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                              <span>
                                <span className="block text-sm font-bold">{item.label}</span>
                                <span className="block text-xs text-brand-muted mt-0.5">{item.desc}</span>
                              </span>
                            </NavLink>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </li>

              <li>
                <NavLink to="/projects" className={navLinkClass}>
                  Projects
                </NavLink>
              </li>

              <li>
                <NavLink to="/career" className={navLinkClass}>
                  Career
                </NavLink>
              </li>

              <li>
                <NavLink to="/contact" className={navLinkClass}>
                  Contact Us
                </NavLink>
              </li>
            </ul>
          </nav>

          {/* Right: Phone + Golden Yellow CTA (Concord design signature) */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <a
              href={siteConfig.contact.phoneHref}
              className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors ${
                isTransparent ? 'text-white/95 hover:text-brand-gold' : 'text-brand-slate hover:text-brand-green'
              }`}
            >
              <Phone
                className={`w-4 h-4 ${isTransparent ? 'text-brand-gold' : 'text-brand-green'}`}
                aria-hidden="true"
              />
              <span className="hidden xl:inline">{siteConfig.contact.phoneDisplay}</span>
              <span className="xl:hidden">Call Office</span>
            </a>

            <Link
              to="/contact"
              className="group inline-flex items-center gap-1.5 rounded-lg bg-brand-gold hover:bg-brand-gold-dark text-brand-ink font-bold text-xs sm:text-sm px-4 py-2 min-h-[40px] shadow-xs transition-all duration-200"
            >
              <span>Contact Us</span>
              <ChevronRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-brand-gold text-brand-ink font-bold text-xs px-3.5 py-2.5 min-h-[44px]"
            >
              <span>Contact Us</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={openMobileDrawer}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className={`inline-flex items-center justify-center rounded-lg border min-w-[44px] min-h-[44px] px-3 transition-colors cursor-pointer ${
                isTransparent
                  ? 'border-white/35 bg-black/25 text-white hover:bg-brand-gold hover:text-brand-ink'
                  : 'border-brand-border bg-brand-canvas text-brand-green hover:bg-brand-green hover:text-white'
              }`}
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
              <span className="sr-only">Menu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Native Modal Dialog Drawer for Mobile & Tablet */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label="Mobile site navigation"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeMobileDrawer();
        }}
        onCancel={() => setDrawerOpen(false)}
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-sm bg-white p-0 text-brand-ink shadow-2xl backdrop:bg-brand-ink/60 backdrop:backdrop-blur-xs"
      >
        <div className="flex h-full flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-center justify-between border-b border-brand-border px-5 py-4">
              <BrandLogo compact to="/" />
              <button
                type="button"
                onClick={closeMobileDrawer}
                aria-label="Close navigation menu"
                autoFocus
                className="inline-flex items-center justify-center rounded-lg border border-brand-border min-w-[44px] min-h-[44px] text-brand-ink hover:bg-brand-canvas cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="p-5 space-y-6" onClick={(e) => { if (e.target.closest('a')) closeMobileDrawer(); }}>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-brand-muted mb-2">
                  Main Navigation
                </p>
                <ul className="space-y-1">
                  <li>
                    <NavLink
                      to="/"
                      end
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-lg px-3 py-3 text-base font-semibold min-h-[44px] ${
                          isActive
                            ? 'bg-brand-green text-white'
                            : 'text-brand-ink hover:bg-brand-canvas'
                        }`
                      }
                    >
                      <span>Home</span>
                      <ChevronRight className="w-4 h-4 opacity-70" aria-hidden="true" />
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/projects"
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-lg px-3 py-3 text-base font-semibold min-h-[44px] ${
                          isActive
                            ? 'bg-brand-green text-white'
                            : 'text-brand-ink hover:bg-brand-canvas'
                        }`
                      }
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <FolderKanban className="w-4 h-4 text-brand-gold" aria-hidden="true" />
                        Our Projects
                      </span>
                      <ChevronRight className="w-4 h-4 opacity-70" aria-hidden="true" />
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/career"
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-lg px-3 py-3 text-base font-semibold min-h-[44px] ${
                          isActive
                            ? 'bg-brand-green text-white'
                            : 'text-brand-ink hover:bg-brand-canvas'
                        }`
                      }
                    >
                      <span>Career</span>
                      <ChevronRight className="w-4 h-4 opacity-70" aria-hidden="true" />
                    </NavLink>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-brand-muted mb-2">
                  Company
                </p>
                <ul className="space-y-1">
                  {companyLinks.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        className={({ isActive }) =>
                          `flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold min-h-[44px] ${
                            isActive
                              ? 'bg-brand-green text-white'
                              : 'text-brand-ink hover:bg-brand-canvas'
                          }`
                        }
                      >
                        <span>{item.label}</span>
                        <ChevronRight className="w-4 h-4 opacity-70" aria-hidden="true" />
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-brand-muted mb-2">
                  Capabilities
                </p>
                <ul className="space-y-1">
                  {expertiseLinks.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        className={({ isActive }) =>
                          `flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold min-h-[44px] ${
                            isActive
                              ? 'bg-brand-green text-white'
                              : 'text-brand-ink hover:bg-brand-canvas'
                          }`
                        }
                      >
                        <span>{item.label}</span>
                        <ChevronRight className="w-4 h-4 opacity-70" aria-hidden="true" />
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          </div>

          <div className="border-t border-brand-border bg-brand-canvas p-5 space-y-3">
            <a
              href={siteConfig.contact.phoneHref}
              className="flex items-center gap-2 text-sm font-semibold text-brand-green min-h-[40px]"
            >
              <Phone className="w-4 h-4 text-brand-gold-dark" aria-hidden="true" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
            <Link
              to="/contact"
              onClick={closeMobileDrawer}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-gold px-4 py-3 text-sm font-bold text-brand-ink min-h-[48px]"
            >
              <span>Contact Us</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </dialog>
    </header>
  );
}
