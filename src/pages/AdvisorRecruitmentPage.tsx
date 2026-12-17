import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, Award, CheckCircle2 } from 'lucide-react';
import { AdvisorPersonaKey } from '../types';

interface AdvisorRecruitmentPageProps {
  initialPersona?: AdvisorPersonaKey;
}

interface PersonaDetails {
  key: AdvisorPersonaKey;
  title: string;
  subtitle: string;
  badge: string;
  schedule: string;
  description: string;
  products: string;
  support: string;
  selectLabel: string;
}

const PERSONAS: PersonaDetails[] = [
  {
    key: 'banker',
    title: 'Retired Bank Employees',
    subtitle: 'Senior Fellowship · Relationship Advisory',
    badge: 'TRACK 01 · SENIOR FELLOWSHIP',
    schedule: 'FLEXIBLE SCHEDULE',
    description:
      'Leverage decades of depositor trust and branch relationships to guide retirees and families into sovereign-backed guaranteed income endowments and lifelong annuity ladders.',
    products: 'Guaranteed Endowments, Deferred Annuities, Term Return of Premium',
    support: 'Joint client calls, custom IRR illustrations, and full paperwork handling',
    selectLabel: 'Retired Bank Employee',
  },
  {
    key: 'mfd',
    title: 'Mutual Fund Distributors',
    subtitle: 'Dual-Product Desk · Fixed-Yield + ULIPs',
    badge: 'TRACK 02 · DUAL-PRODUCT DESK',
    schedule: 'PORTFOLIO EXPANSION',
    description:
      'Increase wallet share with your existing SIP clients by adding tax-exempt ULIPs, capital-protected endowments, and family protection layers.',
    products: 'Low-Load Index ULIPs, Guaranteed Income Plans, Term Protection',
    support: 'Side-by-side MF vs. Insurance tax comparisons and underwriting desk',
    selectLabel: 'Mutual Fund Distributor',
  },
  {
    key: 'professional',
    title: 'Working Professionals',
    subtitle: 'Flexible Practice · Weekend & Evening Support',
    badge: 'TRACK 03 · FLEXIBLE PRACTICE',
    schedule: 'PART-TIME / WEEKEND',
    description:
      'Build a structured secondary income stream advising colleagues and peers on tax-saving wealth plans without leaving your primary career.',
    products: 'Tax-Shield ULIPs, Endowment Ladders, Family Term Cover',
    support: 'Automated proposal decks, evening mentoring, and zero admin overhead',
    selectLabel: 'Working Professional',
  },
  {
    key: 'homemaker',
    title: 'Homemakers',
    subtitle: 'Guided Launchpad · Independent Home Practice',
    badge: 'TRACK 04 · GUIDED LAUNCHPAD',
    schedule: 'SELF-PACED FROM HOME',
    description:
      'Launch an independent, respected financial advisory career from home with step-by-step licensing training and family-network playbooks.',
    products: "Child Education Endowments, Guaranteed Income Plans, Women's Cover",
    support: '1-on-1 licensing coaching, starter client scripts, and senior co-selling',
    selectLabel: 'Homemaker',
  },
  {
    key: 'accountant',
    title: 'Accountants & Tax Practitioners',
    subtitle: 'Tax-Led Advisory · Business & Key-Person',
    badge: 'TRACK 05 · TAX-LED ADVISORY',
    schedule: 'HIGH-TICKET CORPORATE',
    description:
      'Turn seasonal tax-filing conversations into year-round Key-Person business shields, partnership buy-sell reserves, and promoter wealth plans.',
    products: 'Key-Person Insurance, Corporate Surplus Reserves, Executive ULIPs',
    support: 'Tax-deductibility documentation, corporate structuring briefs, and priority underwriting',
    selectLabel: 'Accountant / Tax Practitioner',
  },
];

export function AdvisorRecruitmentPage({ initialPersona }: AdvisorRecruitmentPageProps) {
  const [selectedPersona, setSelectedPersona] = useState<AdvisorPersonaKey>(
    initialPersona || 'banker'
  );
  const [formBg, setFormBg] = useState<AdvisorPersonaKey>(initialPersona || 'banker');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (initialPersona) {
      setSelectedPersona(initialPersona);
      setFormBg(initialPersona);
    }
  }, [initialPersona]);

  const activePersona = PERSONAS.find((p) => p.key === selectedPersona) || PERSONAS[0];

  const handleSelectPersona = (key: AdvisorPersonaKey) => {
    setSelectedPersona(key);
    setFormBg(key);
  };

  const scrollToApply = () => {
    setFormBg(selectedPersona);
    const el = document.getElementById('apply');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.trim().includes('@')) {
      setFormError('Please provide your name, phone number, and a valid email address.');
      return;
    }
    setFormError(null);
    setSubmitted(true);
  };

  return (
    <div>
      {/* Navy Hero Band */}
      <section className="bg-navy-900 text-white py-14 border-b border-gold-500/30">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-gold-400">
              Advisor Recruitment &amp; Partner Onboarding
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[52px] lg:leading-[58px] font-semibold text-balance">
              Build a Respected <span className="text-gold-400">Advisory Practice</span> With Full
              Support.
            </h1>
            <p className="text-base text-navy-100 max-w-2xl text-pretty leading-relaxed">
              Whether you are a retired bank officer, mutual fund distributor, working professional,
              homemaker, or accountant, Dhanlakshmi Financial Consulting equips you with licensing
              mentorship, institutional product illustrations, and recurring renewal income.
            </p>
          </div>

          <div className="lg:col-span-4 rounded-xl bg-navy-950/80 border border-gold-500/30 p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-gold-400">
                Partner Benefits
              </span>
              <Award className="w-5 h-5 text-gold-400 shrink-0" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" aria-hidden="true" />
                <span>Guided IRDAI &amp; carrier onboarding</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" aria-hidden="true" />
                <span>Upfront + multi-year renewal trail</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" aria-hidden="true" />
                <span>Dedicated client proposal desk</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 5-Persona Partner Track Selector */}
      <section id="partner-tracks" className="max-w-7xl mx-auto px-6 py-14">
        <div className="mb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-light-tertiary">
            5 Dedicated Partner Profiles
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 mt-1 text-balance">
            Select Your Background to See Your Track
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 5 Columns: 5 Selectable Personas */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {PERSONAS.map((persona) => {
              const active = selectedPersona === persona.key;
              return (
                <button
                  key={persona.key}
                  type="button"
                  onClick={() => handleSelectPersona(persona.key)}
                  className={`text-left rounded-xl border p-4 flex items-center justify-between gap-3 transition-colors ${
                    active
                      ? 'border-navy-900 bg-navy-100'
                      : 'border-line bg-white hover:bg-light-surface-container-low'
                  }`}
                >
                  <div>
                    <div
                      className={`text-lg font-semibold ${
                        active ? 'text-navy-900' : 'text-ink'
                      }`}
                    >
                      {persona.title}
                    </div>
                    <div className="text-sm text-muted">{persona.subtitle}</div>
                  </div>
                  <ArrowRight
                    className={`w-5 h-5 shrink-0 ${
                      active ? 'text-navy-900' : 'text-muted'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right 7 Columns: Active Persona Playbook Card */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-line p-8 shadow-sm flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
              <span className="font-mono text-xs font-medium px-3 py-1 rounded-full bg-gold-100 text-light-tertiary">
                {activePersona.badge}
              </span>
              <span className="font-mono text-xs font-medium text-navy-900">
                {activePersona.schedule}
              </span>
            </div>

            <div>
              <h3 className="font-serif text-3xl font-bold text-navy-900">
                {activePersona.title}
              </h3>
              <p className="text-base text-muted mt-2 text-pretty leading-relaxed">
                {activePersona.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-lg bg-ivory p-4 border border-line">
                <span className="text-xs font-semibold uppercase tracking-wider text-light-tertiary">
                  Primary Products You Offer
                </span>
                <p className="text-sm text-ink mt-1 leading-relaxed">{activePersona.products}</p>
              </div>
              <div className="rounded-lg bg-ivory p-4 border border-line">
                <span className="text-xs font-semibold uppercase tracking-wider text-light-tertiary">
                  Back-Office Support Provided
                </span>
                <p className="text-sm text-ink mt-1 leading-relaxed">{activePersona.support}</p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToApply}
                className="inline-flex items-center gap-2 px-6 py-3 rounded bg-navy-900 text-white text-xs font-semibold tracking-wider hover:bg-navy-950 transition-colors whitespace-nowrap"
              >
                <span>Apply for This Partner Track</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Onboarding Process */}
      <section className="bg-white border-t border-b border-line py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-light-tertiary">
              How Onboarding Works
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 mt-1 text-balance">
              From Application to Active Practice in 3 Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl bg-ivory border border-line p-6">
              <span className="font-mono text-xs font-medium text-light-tertiary">STEP 01</span>
              <h3 className="font-serif text-2xl font-bold text-navy-900 mt-2">
                Briefing &amp; Track Fit
              </h3>
              <p className="text-sm text-muted mt-2 leading-relaxed">
                A 30-minute call with our founding desk to align your background with the right
                client segments and commission structure.
              </p>
            </div>
            <div className="rounded-xl bg-ivory border border-line p-6">
              <span className="font-mono text-xs font-medium text-light-tertiary">STEP 02</span>
              <h3 className="font-serif text-2xl font-bold text-navy-900 mt-2">
                Licensing &amp; Product Mastery
              </h3>
              <p className="text-sm text-muted mt-2 leading-relaxed">
                Guided exam prep, carrier empanelment, and hands-on training on endowment IRRs,
                ULIPs, and Key-Person structures.
              </p>
            </div>
            <div className="rounded-xl bg-ivory border border-line p-6">
              <span className="font-mono text-xs font-medium text-light-tertiary">STEP 03</span>
              <h3 className="font-serif text-2xl font-bold text-navy-900 mt-2">
                Joint Closures &amp; Trail Income
              </h3>
              <p className="text-sm text-muted mt-2 leading-relaxed">
                Our illustration desk prepares custom client decks while you build recurring
                renewal income across every policy issued.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Advisor Application Form */}
      <section id="apply" className="max-w-4xl mx-auto px-6 py-14">
        <div className="bg-white rounded-xl border border-line p-8 shadow-sm">
          <div className="text-center mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-light-tertiary">
              Partner Application
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 mt-1 text-balance">
              Apply to Join Dhanlakshmi Financial Consulting
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold tracking-wider uppercase text-ink">
                Full Name
              </span>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Sunita Deshmukh"
                className="rounded border border-line px-4 py-2.5 text-sm focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold tracking-wider uppercase text-ink">
                Phone / WhatsApp
              </span>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98200 00000"
                className="rounded border border-line px-4 py-2.5 text-sm focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold tracking-wider uppercase text-ink">
                Email Address
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@email.com"
                className="rounded border border-line px-4 py-2.5 text-sm focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold tracking-wider uppercase text-ink">
                Your Current Background
              </span>
              <select
                value={formBg}
                onChange={(e) => {
                  const key = e.target.value as AdvisorPersonaKey;
                  setFormBg(key);
                  setSelectedPersona(key);
                }}
                className="rounded border border-line px-4 py-2.5 text-sm bg-white focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
              >
                {PERSONAS.map((persona) => (
                  <option key={persona.key} value={persona.key}>
                    {persona.selectLabel}
                  </option>
                ))}
              </select>
            </label>

            <div className="md:col-span-2 pt-2 flex flex-col items-center gap-3">
              <button
                type="submit"
                className="w-full py-3.5 rounded bg-navy-900 text-white text-xs font-semibold tracking-wider hover:bg-navy-950 transition-colors shadow-sm"
              >
                Submit Advisor Application
              </button>

              {formError && <p className="text-sm font-medium text-red-700">{formError}</p>}

              {submitted && (
                <div className="flex items-center gap-2 text-sm font-medium text-success bg-gold-100/70 border border-gold-500/40 rounded-lg px-4 py-3 w-full justify-center">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    Application received! Our partner onboarding lead will contact you within 24
                    hours.
                  </span>
                </div>
              )}
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
