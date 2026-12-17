import { MouseEvent, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NavigationOptions, PageRoute, ROUTE_PATHS } from '../types';
import { BrandLogo } from './BrandLogo';

interface SiteHeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, options?: NavigationOptions) => void;
}

export function SiteHeader({ currentPage, onNavigate }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (
    e: MouseEvent<HTMLAnchorElement>,
    page: PageRoute,
    options?: NavigationOptions
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(page, options);
  };

  const navLinkClass = (isActive: boolean) =>
    `whitespace-nowrap shrink-0 text-sm font-medium transition-colors pb-0.5 ${
      isActive
        ? 'text-navy-900 font-semibold border-b-2 border-gold-500'
        : 'text-ink hover:text-navy-700 border-b-2 border-transparent'
    }`;

  return (
    <>
      {/* Top Gold Accent Strip */}
      <div className="bg-navy-950 text-gold-100 text-xs py-2 px-6 border-b border-gold-500/30">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="tracking-wide uppercase font-medium">
            Securing Today. Empowering Tomorrow.
          </span>
          <span className="font-mono tabular-nums text-gold-400">
            Advisory &amp; Recruitment Desk:{' '}
            <a href="tel:+919274727538" className="underline hover:text-white transition-colors">
              +91 92747 27538
            </a>{' '}
            · Mon–Sat 9:00–19:00
          </span>
        </div>
      </div>

      {/* Sticky Website Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-line sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4 sm:gap-6">
          <a
            href={ROUTE_PATHS.home}
            onClick={(e) => handleLinkClick(e, 'home', { sectionId: 'top' })}
            className="flex items-center gap-2.5 sm:gap-3 text-left shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 rounded-lg"
          >
            <BrandLogo className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg" />
            <div>
              <div className="font-serif text-xl sm:text-2xl font-bold text-navy-900 leading-tight whitespace-nowrap">
                Dhanlakshmi
              </div>
              <div className="text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-gold-600 hidden sm:block whitespace-nowrap">
                Financial Consulting
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 lg:gap-8" aria-label="Main Website Navigation">
            <a
              href={ROUTE_PATHS.plans}
              onClick={(e) => handleLinkClick(e, 'plans')}
              className={navLinkClass(currentPage === 'plans')}
            >
              Investment Plans
            </a>
            <a
              href="/#clients"
              onClick={(e) => handleLinkClick(e, 'home', { sectionId: 'clients' })}
              className={navLinkClass(false)}
            >
              Who We Serve
            </a>
            <a
              href={ROUTE_PATHS.recruitment}
              onClick={(e) => handleLinkClick(e, 'recruitment')}
              className={navLinkClass(currentPage === 'recruitment')}
            >
              Advisor Recruitment
            </a>
            <a
              href={ROUTE_PATHS.assessment}
              onClick={(e) => handleLinkClick(e, 'assessment')}
              className={navLinkClass(currentPage === 'assessment')}
            >
              Assessment
            </a>
            <a
              href="/#contact"
              onClick={(e) => handleLinkClick(e, 'home', { sectionId: 'contact' })}
              className={navLinkClass(false)}
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            {currentPage === 'recruitment' ? (
              <>
                <a
                  href={ROUTE_PATHS.assessment}
                  onClick={(e) => handleLinkClick(e, 'assessment')}
                  className="hidden sm:inline-flex px-4 py-2.5 rounded-lg border border-navy-900 text-navy-900 text-xs sm:text-sm font-semibold hover:bg-navy-100 transition-colors whitespace-nowrap shrink-0"
                >
                  Client Assessment
                </a>
                <a
                  href="#apply"
                  onClick={(e) => handleLinkClick(e, 'recruitment', { sectionId: 'apply' })}
                  className="inline-flex px-4 sm:px-5 py-2.5 rounded-lg bg-navy-900 text-white text-xs sm:text-sm font-semibold hover:bg-navy-800 transition-colors shadow-sm whitespace-nowrap shrink-0"
                >
                  Apply Now
                </a>
              </>
            ) : (
              <>
                <a
                  href={ROUTE_PATHS.recruitment}
                  onClick={(e) => handleLinkClick(e, 'recruitment')}
                  className="hidden sm:inline-flex px-4 py-2.5 rounded-lg border border-navy-900 text-navy-900 text-xs sm:text-sm font-semibold hover:bg-navy-100 transition-colors whitespace-nowrap shrink-0"
                >
                  Become an Advisor
                </a>
                <a
                  href="/#contact"
                  onClick={(e) => handleLinkClick(e, 'home', { sectionId: 'contact' })}
                  className="inline-flex px-3.5 sm:px-5 py-2.5 rounded-lg bg-navy-900 text-white text-xs sm:text-sm font-semibold hover:bg-navy-800 transition-colors shadow-sm whitespace-nowrap shrink-0"
                >
                  Book Consultation
                </a>
              </>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-lg border border-line text-navy-900 hover:bg-navy-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Website Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-line bg-white px-6 py-4 flex flex-col gap-3">
            <a
              href={ROUTE_PATHS.home}
              onClick={(e) => handleLinkClick(e, 'home')}
              className={`py-2 text-sm font-medium ${
                currentPage === 'home' ? 'text-navy-900 font-bold' : 'text-ink'
              }`}
            >
              Home
            </a>
            <a
              href="/#about"
              onClick={(e) => handleLinkClick(e, 'home', { sectionId: 'about' })}
              className="py-2 text-sm font-medium text-ink"
            >
              About Us
            </a>
            <a
              href={ROUTE_PATHS.plans}
              onClick={(e) => handleLinkClick(e, 'plans')}
              className={`py-2 text-sm font-medium ${
                currentPage === 'plans' ? 'text-navy-900 font-bold' : 'text-ink'
              }`}
            >
              Investment Plans
            </a>
            <a
              href="/#clients"
              onClick={(e) => handleLinkClick(e, 'home', { sectionId: 'clients' })}
              className="py-2 text-sm font-medium text-ink"
            >
              Who We Serve
            </a>
            <a
              href={ROUTE_PATHS.recruitment}
              onClick={(e) => handleLinkClick(e, 'recruitment')}
              className={`py-2 text-sm font-medium ${
                currentPage === 'recruitment' ? 'text-navy-900 font-bold' : 'text-ink'
              }`}
            >
              Advisor Recruitment
            </a>
            <a
              href={ROUTE_PATHS.assessment}
              onClick={(e) => handleLinkClick(e, 'assessment')}
              className={`py-2 text-sm font-medium ${
                currentPage === 'assessment' ? 'text-navy-900 font-bold' : 'text-ink'
              }`}
            >
              Client Advisory Assessment
            </a>
            <a
              href="/#contact"
              onClick={(e) => handleLinkClick(e, 'home', { sectionId: 'contact' })}
              className="py-2 text-sm font-medium text-ink"
            >
              Contact Us
            </a>
          </div>
        )}
      </header>
    </>
  );
}
