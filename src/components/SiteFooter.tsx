import { MouseEvent } from 'react';
import { Clock, MapPin, Phone } from 'lucide-react';
import { NavigationOptions, PageRoute, ROUTE_PATHS } from '../types';
import { BrandLogo } from './BrandLogo';

interface SiteFooterProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, options?: NavigationOptions) => void;
}

export function SiteFooter({ currentPage, onNavigate }: SiteFooterProps) {
  const handleLinkClick = (
    e: MouseEvent<HTMLAnchorElement>,
    page: PageRoute,
    options?: NavigationOptions
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(page, options);
  };

  return (
    <footer className="bg-navy-950 text-navy-100 py-12 px-6 border-t border-gold-500/30">
      <div className="max-w-7xl mx-auto flex flex-col gap-8 text-xs">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-6 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <BrandLogo className="w-10 h-10 rounded" />
              <div>
                <div className="font-serif text-lg font-bold text-white leading-tight">
                  Dhanlakshmi Financial Consulting
                </div>
                <div className="text-[11px] uppercase tracking-widest text-gold-400">
                  Securing Today. Empowering Tomorrow.
                </div>
              </div>
            </div>
            <p className="text-xs text-navy-100/80 leading-relaxed max-w-md mt-1">
              An Ahmedabad-based insurance and wealth advisory practice partnering with Axis Max
              Life to deliver guaranteed returns, tax-exempt compounding, and mentored advisor
              careers.
            </p>
          </div>

          {/* Website Pages Column */}
          <div className="md:col-span-3 flex flex-col gap-2.5">
            <div className="text-[11px] font-semibold uppercase tracking-widest text-gold-400 mb-1">
              Website Directory
            </div>
            <a
              href={ROUTE_PATHS.home}
              onClick={(e) => handleLinkClick(e, 'home', { sectionId: 'about' })}
              className="hover:text-gold-400 transition-colors"
            >
              About Dhanlakshmi
            </a>
            <a
              href={ROUTE_PATHS.plans}
              onClick={(e) => handleLinkClick(e, 'plans')}
              className="hover:text-gold-400 transition-colors"
            >
              Axis Max Life Investment Plans
            </a>
            <a
              href="/#clients"
              onClick={(e) => handleLinkClick(e, 'home', { sectionId: 'clients' })}
              className="hover:text-gold-400 transition-colors"
            >
              Who We Serve
            </a>
            <a
              href={ROUTE_PATHS.recruitment}
              onClick={(e) => handleLinkClick(e, 'recruitment')}
              className="hover:text-gold-400 transition-colors"
            >
              Advisor Recruitment Program
            </a>
            <a
              href={ROUTE_PATHS.assessment}
              onClick={(e) => handleLinkClick(e, 'assessment')}
              className="hover:text-gold-400 transition-colors"
            >
              Client Advisory Assessment
            </a>
          </div>

          {/* Contact & Office Column */}
          <div className="md:col-span-4 flex flex-col gap-2.5">
            <div className="text-[11px] font-semibold uppercase tracking-widest text-gold-400 mb-1">
              Advisory &amp; Recruitment Desk
            </div>
            <div className="flex items-start gap-2 text-navy-100/90">
              <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>Ahmedabad, Gujarat · Agency Code: MAX15866G</span>
            </div>
            <div className="flex items-center gap-2 text-navy-100/90">
              <Phone className="w-4 h-4 text-gold-400 shrink-0" aria-hidden="true" />
              <a
                href="tel:+919274727538"
                className="font-mono text-gold-400 hover:underline tabular-nums"
              >
                +91 92747 27538
              </a>
            </div>
            <div className="flex items-center gap-2 text-navy-100/90">
              <Clock className="w-4 h-4 text-gold-400 shrink-0" aria-hidden="true" />
              <span>Mon–Sat · 9:00 AM – 7:00 PM IST</span>
            </div>
          </div>
        </div>

        {/* Statutory Disclosure */}
        <div className="text-[11px] leading-relaxed text-navy-100/75">
          <strong>Agency Code: MAX15866G · Ahmedabad</strong> ·{' '}
          <strong>IRDAI Statutory Disclosure:</strong> Insurance is the subject matter of
          solicitation.{' '}
          {currentPage === 'recruitment' ? (
            <>
              Advisor onboarding, training, and licensing follow IRDAI IC-38 / POSP regulatory
              guidelines.{' '}
              <strong>Beware of Spurious Phone Calls:</strong> IRDAI does not involve in selling
              policies or collecting fees via unauthorized calls.
            </>
          ) : (
            <>
              For more details on risk factors, terms and conditions, please read the sales brochure
              carefully before concluding a sale. Tax benefits under Sec. 80C &amp; Sec. 10(10D) are
              subject to prevailing tax laws.{' '}
              <strong>Beware of Spurious Phone Calls:</strong> IRDAI or its officials do not involve
              in activities like selling insurance policies, announcing bonus, or investment of
              premiums.
            </>
          )}
        </div>
      </div>
    </footer>
  );
}
