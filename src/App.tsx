import { useCallback, useEffect, useState } from 'react';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { AdvisorRecruitmentPage } from './pages/AdvisorRecruitmentPage';
import { ClientAssessmentPage } from './pages/ClientAssessmentPage';
import { HomePage } from './pages/HomePage';
import { InvestmentPlansPage } from './pages/InvestmentPlansPage';
import {
  AdvisorPersonaKey,
  ClientProfile,
  NavigationOptions,
  PageRoute,
  PlanId,
  ROUTE_PATHS,
} from './types';

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'Dhanlakshmi Financial Consulting — Sovereign Navy & Gold',
  plans: 'Axis Max Life Investment Plans — Dhanlakshmi Financial Consulting',
  recruitment: 'Advisor Recruitment & Onboarding — Dhanlakshmi Financial Consulting',
  assessment: 'Client Advisory Assessment — Dhanlakshmi Financial Consulting',
};

function parseRouteFromLocation(): PageRoute {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.replace('#', '').split('/')[0].toLowerCase();

  if (path.includes('/investment-plans') || hash === 'plans') return 'plans';
  if (path.includes('/advisor-recruitment') || hash === 'recruitment') return 'recruitment';
  if (path.includes('/advisory-assessment') || hash === 'assessment') return 'assessment';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(parseRouteFromLocation);
  const [pendingSection, setPendingSection] = useState<string | null>(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash && !['plans', 'recruitment', 'assessment', 'home'].includes(hash)) {
      return hash;
    }
    return null;
  });
  const [assessmentProfile, setAssessmentProfile] = useState<ClientProfile | undefined>(
    undefined
  );
  const [assessmentPlan, setAssessmentPlan] = useState<PlanId | undefined>(undefined);
  const [recruitmentPersona, setRecruitmentPersona] = useState<AdvisorPersonaKey | undefined>(
    undefined
  );
  const [homeInquiryTrack, setHomeInquiryTrack] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(parseRouteFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (pendingSection) {
      const targetId = pendingSection;
      setPendingSection(null);
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentPage, pendingSection]);

  const handleNavigate = useCallback(
    (page: PageRoute, options?: NavigationOptions) => {
      if (options?.profile) {
        setAssessmentProfile(options.profile);
      }
      if (options?.plan) {
        setAssessmentPlan(options.plan);
      } else if (page === 'assessment' && !options?.plan) {
        setAssessmentPlan(undefined);
      }
      if (options?.persona) {
        setRecruitmentPersona(options.persona);
      }
      if (options?.inquiryTrack) {
        setHomeInquiryTrack(options.inquiryTrack);
      }

      const targetPath = ROUTE_PATHS[page];
      const targetUrl = options?.sectionId
        ? `${targetPath}#${options.sectionId}`
        : targetPath;

      if (window.location.pathname + window.location.hash !== targetUrl) {
        window.history.pushState(null, '', targetUrl);
      }

      if (page === currentPage) {
        if (options?.sectionId) {
          const el = document.getElementById(options.sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else {
        setPendingSection(options?.sectionId || null);
        setCurrentPage(page);
      }
    },
    [currentPage]
  );

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-ink font-sans antialiased">
      <SiteHeader currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage onNavigate={handleNavigate} initialInquiryTrack={homeInquiryTrack} />
        )}
        {currentPage === 'plans' && <InvestmentPlansPage onNavigate={handleNavigate} />}
        {currentPage === 'recruitment' && (
          <AdvisorRecruitmentPage initialPersona={recruitmentPersona} />
        )}
        {currentPage === 'assessment' && (
          <ClientAssessmentPage
            initialProfile={assessmentProfile}
            initialPlan={assessmentPlan}
          />
        )}
      </main>

      <SiteFooter currentPage={currentPage} onNavigate={handleNavigate} />
    </div>
  );
}
