import { FormEvent, MouseEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  AdvisorPersonaKey,
  ClientProfile,
  NavigationOptions,
  PageRoute,
  ROUTE_PATHS,
} from '../types';

interface HomePageProps {
  onNavigate: (page: PageRoute, options?: NavigationOptions) => void;
  initialInquiryTrack?: string;
}

const PROFILE_RATES: Record<ClientProfile, number> = {
  individual: 0.068,
  professional: 0.084,
  business: 0.075,
};

const PROFILE_INQUIRY_MAP: Record<ClientProfile, string> = {
  individual: 'Client Advisory — Individual & Family',
  professional: 'Client Advisory — Working Professional',
  business: 'Client Advisory — Business Owner',
};

const INQUIRY_OPTIONS = [
  'Client Advisory — Individual & Family',
  'Client Advisory — Working Professional',
  'Client Advisory — Business Owner',
  'Advisor Recruitment — Retired Bank Employee',
  'Advisor Recruitment — Mutual Fund Distributor',
  'Advisor Recruitment — Working Professional',
  'Advisor Recruitment — Homemaker',
  'Advisor Recruitment — Accountant',
];

const RECRUITMENT_CARDS: Array<{
  key: AdvisorPersonaKey;
  kicker: string;
  title: string;
  description: string;
}> = [
  {
    key: 'banker',
    kicker: '01 · SENIOR TRACK',
    title: 'Retired Bank Employees',
    description:
      'Turn decades of depositor trust into sovereign-backed pension & wealth advisory.',
  },
  {
    key: 'mfd',
    kicker: '02 · DUAL DESK',
    title: 'Mutual Fund Distributors',
    description:
      'Add guaranteed-return insurance & tax-free ULIPs alongside equity SIPs.',
  },
  {
    key: 'professional',
    kicker: '03 · FLEXIBLE',
    title: 'Working Professionals',
    description:
      'Build a structured secondary income advising peers with full back-office help.',
  },
  {
    key: 'homemaker',
    kicker: '04 · LAUNCHPAD',
    title: 'Homemakers',
    description:
      'Start an independent, self-paced advisory practice from home with mentorship.',
  },
  {
    key: 'accountant',
    kicker: '05 · TAX-LED',
    title: 'Accountants',
    description:
      'Expand tax-filing relationships into Key-Person & family wealth mandates.',
  },
];

const FAQ_ITEMS = [
  {
    question: 'Are returns from Axis Max Life guaranteed plans tax-free?',
    answer:
      'Yes. For qualifying life insurance policies structured within Sec. 10(10D) guidelines (where annual premium does not exceed statutory limits and sum assured is at least 10x annualized premium), maturity proceeds and survival payouts are exempt from income tax under prevailing tax laws, alongside Sec. 80C deductions.',
  },
  {
    question: 'How does Dhanlakshmi Financial Consulting help me choose the right plan?',
    answer:
      'We begin with a structured review of your household dependents, existing policies, tax bracket, and horizon. Instead of pushing a single product, we compare guaranteed endowments (SWAG), lifelong income plans (SWIP), and ULIP + Term combinations (WISE) with transparent IRR illustrations.',
  },
  {
    question: 'Do I need prior insurance licensing to join the Advisor Recruitment Program?',
    answer:
      'No prior license is required to apply. Our Ahmedabad partner desk guides retired bankers, mutual fund distributors, working professionals, homemakers, and accountants through IRDAI IC-38 / POSP certification, carrier empanelment, and joint client closures.',
  },
  {
    question: 'What kind of ongoing service do clients receive after purchasing a policy?',
    answer:
      'Every client receives lifelong servicing from our desk—including premium reminders, fund-switch reviews for ULIPs, nomination updates, policy continuance documentation, and priority family claim assistance backed by Axis Max Life’s 99.80% claim settlement record.',
  },
];

export function HomePage({ onNavigate, initialInquiryTrack }: HomePageProps) {
  const [estimatorProfile, setEstimatorProfile] = useState<ClientProfile>('individual');
  const [monthlyContribution, setMonthlyContribution] = useState<number>(15000);
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedTrack, setSelectedTrack] = useState(
    initialInquiryTrack || INQUIRY_OPTIONS[0]
  );
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (initialInquiryTrack) {
      setSelectedTrack(initialInquiryTrack);
    }
  }, [initialInquiryTrack]);

  // Quick Wealth & Tax Estimator calculation (15 years = 180 months)
  const months = 180;
  const monthlyRate = PROFILE_RATES[estimatorProfile] / 12;
  const estimatedMaturity = Math.round(
    monthlyContribution * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate)
  );
  const lifeCover = monthlyContribution * months * 2;

  const handleLinkClick = (
    e: MouseEvent<HTMLAnchorElement>,
    page: PageRoute,
    options?: NavigationOptions
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(page, options);
  };

  const scrollToContactWithTrack = (trackLabel: string) => {
    setSelectedTrack(trackLabel);
    setSubmitted(false);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName || !trimmedEmail.includes('@')) {
      setFormError('Please enter your full name and a valid email address.');
      return;
    }
    setFormError(null);
    setSubmitted(true);
  };

  return (
    <div id="top">
      {/* Deep Navy Split Hero */}
      <section className="bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-gold-500/15 border border-gold-400/40 text-gold-400 text-xs font-semibold uppercase tracking-wider">
              <BadgeCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Insurance-Backed Wealth &amp; Advisor Network</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight text-balance">
              Build Guaranteed Wealth Through{' '}
              <span className="text-gold-400">Disciplined Insurance</span> Planning.
            </h1>

            <p className="text-base sm:text-lg text-navy-100/90 max-w-2xl leading-relaxed text-pretty">
              We guide individuals, working professionals, and business owners to high-certainty
              insurance investment instruments—while mentoring retired bankers, mutual fund
              distributors, accountants, professionals, and homemakers to build thriving advisory
              practices.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={ROUTE_PATHS.plans}
                onClick={(e) => handleLinkClick(e, 'plans')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-gold-500 text-navy-950 font-bold text-sm hover:bg-gold-400 transition-colors shadow-md whitespace-nowrap"
              >
                <span>Explore Investment Plans</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={ROUTE_PATHS.recruitment}
                onClick={(e) => handleLinkClick(e, 'recruitment')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white/10 border border-white/25 text-white font-semibold text-sm hover:bg-white/20 transition-colors whitespace-nowrap"
              >
                <span>Explore Advisor Careers</span>
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/15">
              <div>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-gold-400 tabular-nums">
                  99.4%
                </div>
                <div className="text-xs text-navy-100/80 mt-1">Partner Claim Settlement</div>
              </div>
              <div>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-gold-400 tabular-nums">
                  100%
                </div>
                <div className="text-xs text-navy-100/80 mt-1">Principal-Focused Plans</div>
              </div>
              <div>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-gold-400 tabular-nums">
                  5 Tracks
                </div>
                <div className="text-xs text-navy-100/80 mt-1">Advisor Partner Programs</div>
              </div>
            </div>
          </div>

          {/* Right Quick Estimator Card */}
          <div className="lg:col-span-5 bg-white text-ink rounded-xl p-7 shadow-2xl border border-gold-500/30">
            <div className="flex items-center justify-between border-b border-line pb-4 mb-5">
              <div>
                <h2 className="font-serif text-2xl font-bold text-navy-900">
                  Quick Wealth &amp; Tax Estimator
                </h2>
                <p className="text-xs text-muted mt-0.5">
                  See projected Sec. 10(10D) tax-free maturity from insurance plans
                </p>
              </div>
              <Calculator className="w-6 h-6 text-gold-600 shrink-0" aria-hidden="true" />
            </div>

            <div className="flex flex-col gap-5">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                  I Am A
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { key: 'individual', label: 'Individual' },
                      { key: 'professional', label: 'Professional' },
                      { key: 'business', label: 'Business' },
                    ] as const
                  ).map((item) => {
                    const active = estimatorProfile === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setEstimatorProfile(item.key)}
                        className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-navy-900 text-white'
                            : 'bg-navy-100 text-navy-900 hover:bg-navy-100/80'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1.5">
                  <label htmlFor="ng-range" className="uppercase tracking-wider text-muted">
                    Monthly Contribution
                  </label>
                  <span className="font-mono text-navy-900 tabular-nums">
                    ₹{monthlyContribution.toLocaleString('en-IN')} / mo
                  </span>
                </div>
                <input
                  id="ng-range"
                  type="range"
                  min={5000}
                  max={200000}
                  step={5000}
                  value={monthlyContribution}
                  onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                  className="w-full accent-navy-900 cursor-pointer"
                />
              </div>

              <div className="bg-gold-100/70 border border-gold-500/30 rounded-lg p-4 flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold uppercase text-gold-600">
                    Est. 15-Yr Maturity
                  </div>
                  <div className="font-serif text-2xl sm:text-3xl font-bold text-navy-900 tabular-nums mt-0.5">
                    ₹{estimatedMaturity.toLocaleString('en-IN')}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-semibold uppercase text-muted">Life Cover</div>
                  <div className="font-mono text-sm font-bold text-navy-900 tabular-nums mt-1">
                    ₹{lifeCover.toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => scrollToContactWithTrack(PROFILE_INQUIRY_MAP[estimatorProfile])}
                className="w-full py-3 rounded-lg bg-navy-900 text-white font-semibold text-sm text-center hover:bg-navy-800 transition-colors"
              >
                Request Full Plan Illustration
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Dhanlakshmi Financial Consulting */}
      <section id="about" className="bg-white border-b border-line py-14">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
              About Our Practice · Agency Code MAX15866G
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 text-balance">
              Long-Term Certainty Before Short-Term Speculation
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed text-pretty">
              Headquartered in Ahmedabad, Dhanlakshmi Financial Consulting partners with Axis Max
              Life Insurance to help Indian households and business owners build tax-efficient,
              capital-protected wealth. Every recommendation is backed by transparent IRR
              illustrations, clear tax documentation under Sec. 80C and Sec. 10(10D), and lifelong
              policy servicing.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl bg-ivory border border-line p-5">
              <ShieldCheck className="w-6 h-6 text-navy-900 mb-3" aria-hidden="true" />
              <div className="font-serif text-lg font-bold text-navy-900">99.80% Claims Paid</div>
              <p className="text-xs text-muted mt-1 leading-relaxed">
                Backed by Axis Max Life’s industry-leading claim settlement track record.
              </p>
            </div>
            <div className="rounded-xl bg-ivory border border-line p-5">
              <CheckCircle2 className="w-6 h-6 text-gold-600 mb-3" aria-hidden="true" />
              <div className="font-serif text-lg font-bold text-navy-900">Custom Illustrations</div>
              <p className="text-xs text-muted mt-1 leading-relaxed">
                Side-by-side guaranteed vs. market-linked projections before you commit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Client Segments & Insurance Strategies */}
      <section id="clients" className="py-16 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
            Tailored Advisory
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 mt-2 text-balance">
            Investment Solutions for Every Stage
          </h2>
          <p className="text-sm sm:text-base text-muted mt-3">
            Structured insurance-industry products designed for capital protection, tax efficiency,
            and lifelong income.
          </p>
        </div>

        <div id="advisory" className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
          <div className="bg-white rounded-xl p-7 border border-line shadow-sm flex flex-col justify-between gap-6">
            <div>
              <div className="w-11 h-11 rounded-lg bg-navy-100 text-navy-900 flex items-center justify-center mb-5">
                <Users className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-navy-900">
                Individuals &amp; Families
              </h3>
              <p className="text-sm text-muted mt-2 leading-relaxed">
                Guaranteed income endowments, child education milestones, and term-with-return-of-premium
                plans that lock in zero-volatility returns.
              </p>
            </div>
            <div className="pt-4 border-t border-line flex items-center justify-between text-xs font-semibold text-navy-900">
              <span className="font-mono text-gold-600">6.8% – 7.1% SEC. 10(10D) IRR</span>
              <button
                type="button"
                onClick={() => scrollToContactWithTrack(PROFILE_INQUIRY_MAP.individual)}
                className="hover:underline whitespace-nowrap"
              >
                Consult Now →
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl p-7 border border-line shadow-sm flex flex-col justify-between gap-6">
            <div>
              <div className="w-11 h-11 rounded-lg bg-navy-100 text-navy-900 flex items-center justify-center mb-5">
                <Briefcase className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-navy-900">Working Professionals</h3>
              <p className="text-sm text-muted mt-2 leading-relaxed">
                Low-load index ULIPs and deferred annuity ladders that compound tax-free under Sec.
                10(10D) and let you rebalance equity-to-debt without capital gains tax.
              </p>
            </div>
            <div className="pt-4 border-t border-line flex items-center justify-between text-xs font-semibold text-navy-900">
              <span className="font-mono text-gold-600">SEC. 80C &amp; 10(10D) SHIELD</span>
              <button
                type="button"
                onClick={() => scrollToContactWithTrack(PROFILE_INQUIRY_MAP.professional)}
                className="hover:underline whitespace-nowrap"
              >
                Consult Now →
              </button>
            </div>
          </div>

          <div className="bg-navy-900 text-white rounded-xl p-7 shadow-md flex flex-col justify-between gap-6">
            <div>
              <div className="w-11 h-11 rounded-lg bg-gold-500/20 text-gold-400 flex items-center justify-center mb-5">
                <Building2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-2xl font-bold">Business Owners</h3>
              <p className="text-sm text-navy-100/90 mt-2 leading-relaxed">
                Key-Person protection, partnership buy-sell reserves, and corporate surplus plans
                that ring-fence business continuity and tax savings.
              </p>
            </div>
            <div className="pt-4 border-t border-white/15 flex items-center justify-between text-xs font-semibold">
              <span className="font-mono text-gold-400">KEY-PERSON &amp; LIQUIDITY</span>
              <button
                type="button"
                onClick={() => scrollToContactWithTrack(PROFILE_INQUIRY_MAP.business)}
                className="text-gold-400 hover:underline whitespace-nowrap"
              >
                Consult Now →
              </button>
            </div>
          </div>
        </div>

        {/* Flagship Plans Banner Link */}
        <div className="mt-10 rounded-xl bg-navy-100/70 border border-line p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
              Axis Max Life Partner Portfolio
            </span>
            <h3 className="font-serif text-2xl font-bold text-navy-900 mt-1">
              Compare SWAG, SWIP &amp; WISE Investment Plans Side-by-Side
            </h3>
            <p className="text-sm text-muted mt-1 max-w-2xl">
              Review guaranteed return structures, lifelong pension payouts, and ULIP + Smart Term
              combinations in detail.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={ROUTE_PATHS.plans}
              onClick={(e) => handleLinkClick(e, 'plans')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors whitespace-nowrap"
            >
              <span>Compare All Plans</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={ROUTE_PATHS.assessment}
              onClick={(e) => handleLinkClick(e, 'assessment')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-navy-900 text-navy-900 text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap"
            >
              <span>Take Client Assessment</span>
            </a>
          </div>
        </div>
      </section>

      {/* Advisor Recruitment Section */}
      <section id="recruitment" className="bg-white border-t border-b border-line py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
                Partner With Us
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 mt-2">
                Advisor Recruitment Program
              </h2>
              <p className="text-sm sm:text-base text-muted mt-2">
                Build a respected, recurring-income financial advisory career with full licensing
                mentorship, illustration support, and carrier access.
              </p>
            </div>
            <a
              href={ROUTE_PATHS.recruitment}
              onClick={(e) => handleLinkClick(e, 'recruitment', { sectionId: 'apply' })}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gold-500 text-navy-950 font-bold text-sm hover:bg-gold-400 transition-colors self-start whitespace-nowrap"
            >
              <span>Apply as an Advisor</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {RECRUITMENT_CARDS.map((card) => (
              <a
                key={card.key}
                href={`${ROUTE_PATHS.recruitment}#partner-tracks`}
                onClick={(e) =>
                  handleLinkClick(e, 'recruitment', {
                    persona: card.key,
                    sectionId: 'partner-tracks',
                  })
                }
                className="text-left p-5 rounded-xl bg-ivory border border-line hover:border-navy-900 hover:bg-navy-100/40 transition-colors flex flex-col justify-start"
              >
                <div className="text-xs font-mono font-semibold text-gold-600 mb-2">
                  {card.kicker}
                </div>
                <h3 className="font-serif text-xl font-bold text-navy-900">{card.title}</h3>
                <p className="text-xs text-muted mt-2 leading-relaxed">{card.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section id="faq" className="py-16 max-w-4xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
            Common Questions
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 mt-2">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={item.question}
                className="bg-white rounded-xl border border-line overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-ivory/70 transition-colors"
                >
                  <span className="font-serif text-lg font-semibold text-navy-900">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-navy-900 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm text-muted leading-relaxed border-t border-line/60">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Website Contact & Consultation Section */}
      <section id="contact" className="pb-16 pt-4 max-w-6xl mx-auto px-6">
        <div className="bg-white rounded-xl border border-line p-8 lg:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-line pb-8 lg:pb-0 lg:pr-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
                Contact Our Desk
              </span>
              <h2 className="font-serif text-3xl font-bold text-navy-900 mt-2 text-balance">
                Start Your Consultation or Advisor Application
              </h2>
              <p className="text-sm text-muted mt-3 leading-relaxed">
                Speak directly with our senior advisory desk or send us your details below. We
                prepare custom illustrations and onboarding briefings within 24 hours.
              </p>
            </div>

            <div className="flex flex-col gap-4 text-sm text-ink">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Direct Advisory Phone
                  </div>
                  <a
                    href="tel:+919274727538"
                    className="font-mono font-semibold text-navy-900 hover:underline tabular-nums"
                  >
                    +91 92747 27538
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Office &amp; Agency Code
                  </div>
                  <div className="font-medium text-navy-900">
                    Ahmedabad, Gujarat · MAX15866G
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Consultation Hours
                  </div>
                  <div className="font-medium text-navy-900">Monday – Saturday, 9:00 – 19:00</div>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleInquirySubmit} className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-5 self-center">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink">
                Full Name
              </span>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your Full Name"
                className="rounded-lg border border-line px-4 py-3 text-sm focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink">
                Email Address
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@email.com"
                className="rounded-lg border border-line px-4 py-3 text-sm focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
              />
            </label>

            <label className="md:col-span-2 flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink">
                Inquiry Track
              </span>
              <select
                value={selectedTrack}
                onChange={(e) => setSelectedTrack(e.target.value)}
                className="rounded-lg border border-line px-4 py-3 text-sm bg-white focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
              >
                {INQUIRY_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="submit"
              className="md:col-span-2 py-3.5 rounded-lg bg-navy-900 text-white font-semibold text-sm hover:bg-navy-800 transition-colors"
            >
              Submit Request
            </button>

            {formError && (
              <p className="md:col-span-2 text-center text-sm font-medium text-red-700">
                {formError}
              </p>
            )}

            {submitted && (
              <div className="md:col-span-2 rounded-lg bg-gold-100/80 border border-gold-500/40 px-4 py-3 flex items-center justify-center gap-2 text-sm font-medium text-navy-900">
                <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                <span>
                  Thank you, {fullName.trim()}! Our Ahmedabad advisory desk has received your
                  request for {selectedTrack} and will reach out within 24 hours.
                </span>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
