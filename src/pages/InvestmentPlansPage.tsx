import { MouseEvent, useState } from 'react';
import { Banknote, CheckCircle2, ShieldCheck, TrendingUp } from 'lucide-react';
import { ClientProfile, NavigationOptions, PageRoute, PlanId, ROUTE_PATHS } from '../types';

interface InvestmentPlansPageProps {
  onNavigate: (page: PageRoute, options?: NavigationOptions) => void;
}

type PlanFilter = 'all' | ClientProfile;

const SIM_PLANS: Record<PlanId, { label: string; irr: number; note: string }> = {
  swag: { label: 'SWAG', irr: 0.071, note: 'Guaranteed Sec. 10(10D)' },
  swip: { label: 'SWIP', irr: 0.074, note: 'Income + Cash Bonus' },
  wise: { label: 'WISE', irr: 0.105, note: 'Market-Linked ULIP Est.' },
};

export function InvestmentPlansPage({ onNavigate }: InvestmentPlansPageProps) {
  const [filter, setFilter] = useState<PlanFilter>('all');
  const [simPlan, setSimPlan] = useState<PlanId>('swag');
  const [monthlyPremium, setMonthlyPremium] = useState<number>(25000);

  // 15-Year Corpus Calculation matching Stitch specification
  const months = 180;
  const r = SIM_PLANS[simPlan].irr / 12;
  const corpus = Math.round(monthlyPremium * ((Math.pow(1 + r, months) - 1) / r));
  const annual = monthlyPremium * 12;
  const taxSaved = Math.min(46800, Math.round(Math.min(annual, 150000) * 0.312));
  const cover = annual * 10;

  const isHighlighted = (profiles: ClientProfile[]) =>
    filter === 'all' || profiles.includes(filter);

  const handlePlanQuoteClick = (
    e: MouseEvent<HTMLAnchorElement>,
    profile: ClientProfile,
    plan: PlanId
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate('assessment', { profile, plan });
  };

  return (
    <div>
      {/* Navy Hero Band */}
      <section className="bg-navy-900 text-white py-12 border-b border-gold-500/30">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-wider uppercase text-gold-400">
              Axis Max Life Partner Portfolio · 99.80% Claims Paid
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[52px] lg:leading-[58px] font-semibold mt-2 text-balance">
              Curated Insurance <span className="text-gold-400">Investment Plans</span>
            </h1>
          </div>
          <p className="text-base text-navy-100 max-w-md text-pretty leading-relaxed">
            Compare Axis Max Life’s flagship guaranteed, lifelong income, and wealth-protection
            plans—structured for Sec. 80C &amp; Sec. 10(10D) tax efficiency.
          </p>
        </div>
      </section>

      {/* Profile Filter & Core Product Cards */}
      <section className="max-w-7xl mx-auto px-6 py-12 flex flex-col gap-8">
        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-5">
          <div>
            <h2 className="font-serif text-2xl font-bold text-navy-900">
              Axis Max Life Flagship Solutions
            </h2>
            <p className="text-sm text-muted mt-1">
              Select a client profile to highlight the best-fit plan structure.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { key: 'all', label: 'All Plans' },
                { key: 'individual', label: 'Individuals' },
                { key: 'professional', label: 'Professionals' },
                { key: 'business', label: 'Business Owners' },
              ] as const
            ).map((btn) => {
              const active = filter === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => setFilter(btn.key)}
                  className={`px-4 py-2 rounded text-xs font-semibold tracking-wider transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-navy-900 text-white'
                      : 'bg-navy-100 text-navy-900 hover:bg-line'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Product 1: SWAG */}
          <article
            className={`bg-white rounded-xl border border-line p-7 shadow-sm flex flex-col justify-between gap-6 transition-opacity ${
              isHighlighted(['individual', 'business']) ? 'opacity-100' : 'opacity-45'
            }`}
          >
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-medium px-2.5 py-1 rounded bg-gold-100 text-light-tertiary">
                  SWAG · NON-LINKED
                </span>
                <ShieldCheck className="w-5 h-5 text-navy-900 shrink-0" aria-hidden="true" />
              </div>

              <div>
                <h3 className="font-serif text-2xl font-bold text-navy-900">Axis Max Life SWAG</h3>
                <p className="text-sm font-semibold text-light-tertiary mt-1">
                  Smart Wealth Advantage Guarantee Plan
                </p>
                <p className="text-sm text-muted mt-2 text-pretty leading-relaxed">
                  Lock in 100% guaranteed returns with zero market volatility across 5 flexible
                  variants—Early Wealth, Long-Term Wealth, or Whole Life Income.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 bg-light-surface-container-low rounded-lg p-4 border border-line">
                <div>
                  <div className="text-[11px] font-semibold tracking-wider uppercase text-muted">
                    Tax-Free IRR
                  </div>
                  <div className="font-mono text-lg font-semibold text-navy-900 tabular-nums mt-0.5">
                    6.8% – 7.1%
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold tracking-wider uppercase text-muted">
                    Tax Shield
                  </div>
                  <div className="font-mono text-lg font-semibold text-navy-900 tabular-nums mt-0.5">
                    80C &amp; 10(10D)
                  </div>
                </div>
              </div>

              <ul className="flex flex-col gap-2.5 text-sm text-ink">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-success shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>5 variants including Whole Life &amp; Milestone payouts</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-success shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Option to delay 12 months premium + ₹2L instant claim</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-success shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Policy Continuance Benefit (PCB) on life insured&apos;s demise</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-line flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-muted">For Families &amp; Founders</span>
              <a
                href={ROUTE_PATHS.assessment}
                onClick={(e) => handlePlanQuoteClick(e, 'individual', 'swag')}
                className="px-4 py-2 rounded bg-navy-900 text-white text-xs font-semibold tracking-wider hover:bg-navy-950 transition-colors whitespace-nowrap"
              >
                Get SWAG Quote
              </a>
            </div>
          </article>

          {/* Product 2: SWIP */}
          <article
            className={`bg-white rounded-xl border border-line p-7 shadow-sm flex flex-col justify-between gap-6 transition-opacity ${
              isHighlighted(['individual', 'professional']) ? 'opacity-100' : 'opacity-45'
            }`}
          >
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-medium px-2.5 py-1 rounded bg-gold-100 text-light-tertiary">
                  SWIP · LIFELONG INCOME
                </span>
                <Banknote className="w-5 h-5 text-navy-900 shrink-0" aria-hidden="true" />
              </div>

              <div>
                <h3 className="font-serif text-2xl font-bold text-navy-900">Axis Max Life SWIP</h3>
                <p className="text-sm font-semibold text-light-tertiary mt-1">
                  Smart Wealth Income Plan
                </p>
                <p className="text-sm text-muted mt-2 text-pretty leading-relaxed">
                  Build a secondary, tax-free income stream from the 2nd policy year or defer it for
                  retirement—with guaranteed payouts plus annual cash bonuses.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 bg-light-surface-container-low rounded-lg p-4 border border-line">
                <div>
                  <div className="text-[11px] font-semibold tracking-wider uppercase text-muted">
                    Income Horizon
                  </div>
                  <div className="font-mono text-lg font-semibold text-navy-900 tabular-nums mt-0.5">
                    Up to Age 100
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold tracking-wider uppercase text-muted">
                    Payout Start
                  </div>
                  <div className="font-mono text-lg font-semibold text-navy-900 tabular-nums mt-0.5">
                    2nd Policy Yr
                  </div>
                </div>
              </div>

              <ul className="flex flex-col gap-2.5 text-sm text-ink">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-success shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Early Income, Money Back, or Deferred Income options</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-success shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Accrue survival payouts &amp; withdraw flexibly anytime</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-success shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Guaranteed Money Back + Cash Bonuses + PCB</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-line flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-muted">For Cashflow &amp; Pension</span>
              <a
                href={ROUTE_PATHS.assessment}
                onClick={(e) => handlePlanQuoteClick(e, 'individual', 'swip')}
                className="px-4 py-2 rounded bg-navy-900 text-white text-xs font-semibold tracking-wider hover:bg-navy-950 transition-colors whitespace-nowrap"
              >
                Get SWIP Quote
              </a>
            </div>
          </article>

          {/* Product 3: WISE Strategy (Featured Navy Card) */}
          <article
            className={`bg-navy-900 text-white rounded-xl border border-gold-500/40 p-7 shadow-xl flex flex-col justify-between gap-6 transition-opacity ${
              isHighlighted(['professional', 'business']) ? 'opacity-100' : 'opacity-45'
            }`}
          >
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-medium px-2.5 py-1 rounded bg-navy-950 text-gold-400 border border-gold-500/30">
                  WISE · WEALTH + TERM
                </span>
                <TrendingUp className="w-5 h-5 text-gold-400 shrink-0" aria-hidden="true" />
              </div>

              <div>
                <h3 className="font-serif text-2xl font-bold text-white">Axis Max Life WISE</h3>
                <p className="text-sm font-semibold text-gold-400 mt-1">
                  Wealth &amp; Income Strategy (ULIP + Smart Term)
                </p>
                <p className="text-sm text-navy-100 mt-2 text-pretty leading-relaxed">
                  Pairs market-linked Smart Wealth / Flexi ULIP compounding with Smart Term Plan
                  Plus—maximizing tax-free growth and ₹1 Cr+ family protection.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 bg-navy-950/80 rounded-lg p-4 border border-gold-500/30">
                <div>
                  <div className="text-[11px] font-semibold tracking-wider uppercase text-gold-400">
                    Fund Switching
                  </div>
                  <div className="font-mono text-lg font-semibold text-white tabular-nums mt-0.5">
                    0% LTCG Tax
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold tracking-wider uppercase text-gold-400">
                    Term Cover
                  </div>
                  <div className="font-mono text-lg font-semibold text-white tabular-nums mt-0.5">
                    ₹1 Cr – ₹5 Cr+
                  </div>
                </div>
              </div>

              <ul className="flex flex-col gap-2.5 text-sm text-navy-100">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-gold-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Unlimited tax-free equity-to-debt fund switches</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-gold-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Smart Term Plan Plus with Return of Premium option</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-gold-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Key-Person &amp; 40 Critical Illness rider readiness</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-gold-500/30 flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-gold-400">
                For High-Growth &amp; Business
              </span>
              <a
                href={ROUTE_PATHS.assessment}
                onClick={(e) => handlePlanQuoteClick(e, 'business', 'wise')}
                className="px-4 py-2 rounded bg-gold-500 text-navy-950 text-xs font-bold tracking-wider hover:bg-gold-400 transition-colors whitespace-nowrap"
              >
                Get WISE Quote
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* Interactive Plan Projection Strip */}
      <section className="bg-navy-100/60 border-y border-line py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-xl border border-line p-7 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-light-tertiary">
                Interactive Illustration Preview
              </span>
              <h2 className="font-serif text-2xl font-bold text-navy-900">
                Compare 15-Year Corpus in ₹
              </h2>
              <div className="grid grid-cols-3 gap-2">
                {(['swag', 'swip', 'wise'] as const).map((key) => {
                  const active = simPlan === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSimPlan(key)}
                      className={`py-2.5 px-3 rounded text-xs font-semibold tracking-wider transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-navy-900 text-white'
                          : 'bg-navy-100 text-navy-900 hover:bg-line'
                      }`}
                    >
                      {SIM_PLANS[key].label}
                    </button>
                  );
                })}
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="sim-range"
                    className="text-xs font-semibold uppercase tracking-wider text-muted"
                  >
                    Monthly Premium
                  </label>
                  <span className="font-mono text-sm font-medium text-navy-900 tabular-nums">
                    ₹{monthlyPremium.toLocaleString('en-IN')} / mo
                  </span>
                </div>
                <input
                  id="sim-range"
                  type="range"
                  min={10000}
                  max={150000}
                  step={5000}
                  value={monthlyPremium}
                  onChange={(e) => setMonthlyPremium(Number(e.target.value))}
                  className="w-full accent-navy-900 cursor-pointer"
                />
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-navy-900 text-white rounded-lg p-5 flex flex-col justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-gold-400">
                  Est. 15-Yr Value
                </span>
                <span className="font-serif text-2xl font-bold tabular-nums">
                  ₹{corpus.toLocaleString('en-IN')}
                </span>
                <span className="text-sm text-navy-100">{SIM_PLANS[simPlan].note}</span>
              </div>
              <div className="bg-light-surface-container-low rounded-lg p-5 border border-line flex flex-col justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Annual Tax Saved
                </span>
                <span className="font-serif text-2xl font-bold text-navy-900 tabular-nums">
                  ₹{taxSaved.toLocaleString('en-IN')}
                </span>
                <span className="text-sm text-muted">Under Sec. 80C (Old Regime)</span>
              </div>
              <div className="bg-light-surface-container-low rounded-lg p-5 border border-line flex flex-col justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Base Life Cover
                </span>
                <span className="font-serif text-2xl font-bold text-navy-900 tabular-nums">
                  ₹{cover.toLocaleString('en-IN')}
                </span>
                <span className="text-sm text-muted">10x Annualized + PCB</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Side-by-Side Comparison Matrix */}
      <section className="max-w-7xl mx-auto px-6 py-12 flex flex-col gap-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-light-tertiary">
            Side-by-Side Specification Matrix
          </span>
          <h2 className="font-serif text-3xl font-bold text-navy-900 mt-1">
            Compare Key Features
          </h2>
        </div>

        <div className="bg-white rounded-xl border border-line shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-navy-900 text-white">
                <th className="py-4 px-5 text-xs font-semibold tracking-wider uppercase">
                  Parameter
                </th>
                <th className="py-4 px-5 text-xs font-semibold tracking-wider uppercase">
                  Axis Max Life SWAG
                </th>
                <th className="py-4 px-5 text-xs font-semibold tracking-wider uppercase">
                  Axis Max Life SWIP
                </th>
                <th className="py-4 px-5 text-xs font-semibold tracking-wider uppercase text-gold-400">
                  Axis Max Life WISE
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-sm">
              <tr>
                <td className="py-4 px-5 font-semibold text-navy-900">Plan Category</td>
                <td className="py-4 px-5 text-ink">Non-Linked, Non-Participating</td>
                <td className="py-4 px-5 text-ink">Non-Linked, Participating</td>
                <td className="py-4 px-5 text-ink">Unit-Linked (ULIP) + Pure Term</td>
              </tr>
              <tr className="bg-light-surface-container-low/50">
                <td className="py-4 px-5 font-semibold text-navy-900">Return Structure</td>
                <td className="py-4 px-5 text-ink">100% Guaranteed at Inception</td>
                <td className="py-4 px-5 text-ink">Guaranteed Income + Cash Bonus</td>
                <td className="py-4 px-5 text-ink">Market-Linked Equity/Debt Funds</td>
              </tr>
              <tr>
                <td className="py-4 px-5 font-semibold text-navy-900">Income &amp; Liquidity</td>
                <td className="py-4 px-5 text-ink">Lump sum or 5–30 yr payouts</td>
                <td className="py-4 px-5 text-ink">From 2nd year till Age 100</td>
                <td className="py-4 px-5 text-ink">Partial withdrawals post 5 yrs</td>
              </tr>
              <tr className="bg-light-surface-container-low/50">
                <td className="py-4 px-5 font-semibold text-navy-900">Death &amp; PCB Cover</td>
                <td className="py-4 px-5 text-ink">10x Premium + PCB + ₹2L Instant</td>
                <td className="py-4 px-5 text-ink">Whole Life Cover + PCB Option</td>
                <td className="py-4 px-5 text-ink">₹1 Cr+ Term + Critical Illness</td>
              </tr>
              <tr>
                <td className="py-4 px-5 font-semibold text-navy-900">Tax Benefits</td>
                <td className="py-4 px-5 font-mono text-xs text-navy-900">Sec. 80C &amp; Sec. 10(10D)</td>
                <td className="py-4 px-5 font-mono text-xs text-navy-900">Sec. 80C &amp; Sec. 10(10D)</td>
                <td className="py-4 px-5 font-mono text-xs text-navy-900">
                  0% LTCG Switch + 80C/10(10D)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
