import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ClientProfile, PlanId } from '../types';

interface ClientAssessmentPageProps {
  initialProfile?: ClientProfile;
  initialPlan?: PlanId;
}

const PROFILE_CONFIG: Record<
  ClientProfile,
  {
    tag: string;
    irr: number;
    taxRate: number;
    strategy: string;
    note: string;
  }
> = {
  individual: {
    tag: 'INDIVIDUAL',
    irr: 0.068,
    taxRate: 0.3,
    strategy: 'Guaranteed Income Endowment + Term Return of Premium',
    note: 'Balances sovereign-backed guaranteed maturity payouts under Sec. 10(10D) with full family protection and zero equity volatility.',
  },
  professional: {
    tag: 'PROFESSIONAL',
    irr: 0.084,
    taxRate: 0.34,
    strategy: 'Low-Load Index ULIP + Deferred Annuity Ladder',
    note: 'Maximizes Sec. 80C & 10(10D) tax-exempt compounding with zero-tax debt-to-equity switching and retirement income lock-in.',
  },
  business: {
    tag: 'BUSINESS OWNER',
    irr: 0.075,
    taxRate: 0.35,
    strategy: 'Key-Person Business Shield + Corporate Surplus Reserve',
    note: 'Protects enterprise cash flow against founder risk while building off-balance-sheet, tax-efficient liquidity.',
  },
};

const PLAN_LABELS: Record<PlanId, string> = {
  swag: 'Axis Max Life SWAG (Guaranteed)',
  swip: 'Axis Max Life SWIP (Lifelong Income)',
  wise: 'Axis Max Life WISE (ULIP + Smart Term)',
};

const OBJECTIVE_OPTIONS = [
  'Guaranteed Sec. 10(10D) Tax-Free Income',
  'Market-Linked ULIP Compounding',
  'Deferred Retirement Annuity Ladder',
  'Key-Person & Business Continuity',
];

export function ClientAssessmentPage({
  initialProfile,
  initialPlan,
}: ClientAssessmentPageProps) {
  const [selectedProfile, setSelectedProfile] = useState<ClientProfile>(
    initialProfile || 'individual'
  );
  const [selectedCapacity, setSelectedCapacity] = useState<number>(35000);
  const [selectedHorizon, setSelectedHorizon] = useState<number>(15);

  const [fullName, setFullName] = useState('');
  const [ageBracket, setAgeBracket] = useState('36 – 45 Years');
  const [dependents, setDependents] = useState('1 – 2 Dependents');
  const [existingPortfolio, setExistingPortfolio] = useState(
    'Have Policies — Need Yield & Gap Audit'
  );
  const [objectives, setObjectives] = useState<string[]>([
    'Guaranteed Sec. 10(10D) Tax-Free Income',
    'Market-Linked ULIP Compounding',
  ]);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (initialProfile) {
      setSelectedProfile(initialProfile);
    }
  }, [initialProfile]);

  const activeConfig = PROFILE_CONFIG[selectedProfile];
  const months = selectedHorizon * 12;
  const monthlyRate = activeConfig.irr / 12;
  const principal = selectedCapacity * months;
  const maturity = Math.round(
    selectedCapacity * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate)
  );
  const tax = Math.round(principal * activeConfig.taxRate);
  const cover = principal * 2;

  const toggleObjective = (item: string) => {
    setObjectives((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim().includes('@') || !phone.trim()) {
      setFormError('Please enter your full name, email address, and phone number.');
      return;
    }
    setFormError(null);
    setSubmitted(true);
  };

  return (
    <div>
      {/* Navy Header Band */}
      <section className="bg-navy-900 text-white py-12 border-b border-gold-500/30">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-gold-400">
              Client Insurance &amp; Wealth Diagnostic
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[52px] lg:leading-[58px] font-semibold mt-2 text-balance">
              Client Advisory <span className="text-gold-400">Assessment</span>
            </h1>
          </div>
          <p className="text-base text-navy-100 max-w-md text-pretty leading-relaxed">
            Complete this 3-step diagnostic to receive a personalized comparison of guaranteed
            endowments, tax-exempt ULIPs, and business protection plans.
          </p>
        </div>
      </section>

      {/* 8:4 Split Form & Live Diagnostic Preview */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Columns */}
          <form onSubmit={handleSubmit} className="lg:col-span-8 flex flex-col gap-6">
            {/* Step 1 */}
            <div className="bg-white rounded-xl border border-line p-7 shadow-sm flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <h2 className="font-serif text-2xl font-bold text-navy-900">
                  01. Client Profile &amp; Household
                </h2>
                <span className="font-mono text-xs font-medium text-light-tertiary">
                  STEP 1 OF 3
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Select Your Primary Profile
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(
                    [
                      {
                        key: 'individual',
                        title: 'Individual & Family',
                        desc: 'Principal safety & legacy',
                      },
                      {
                        key: 'professional',
                        title: 'Working Professional',
                        desc: 'Tax shield & ULIP growth',
                      },
                      {
                        key: 'business',
                        title: 'Business Owner',
                        desc: 'Key-person & corporate reserve',
                      },
                    ] as const
                  ).map((choice) => {
                    const active = selectedProfile === choice.key;
                    return (
                      <button
                        key={choice.key}
                        type="button"
                        onClick={() => setSelectedProfile(choice.key)}
                        className={`text-left rounded border p-4 flex flex-col gap-1 transition-colors ${
                          active
                            ? 'border-navy-900 bg-navy-100'
                            : 'border-line bg-white hover:bg-light-surface-container-low'
                        }`}
                      >
                        <span
                          className={`text-sm font-semibold ${
                            active ? 'text-navy-900' : 'text-ink'
                          }`}
                        >
                          {choice.title}
                        </span>
                        <span className="text-xs text-muted">{choice.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold tracking-wider uppercase text-ink">
                    Full Name
                  </span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Rajesh Kulkarni"
                    className="rounded border border-line px-4 py-2.5 text-sm text-ink focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold tracking-wider uppercase text-ink">
                    Age Bracket
                  </span>
                  <select
                    value={ageBracket}
                    onChange={(e) => setAgeBracket(e.target.value)}
                    className="rounded border border-line px-4 py-2.5 text-sm text-ink bg-white focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                  >
                    <option>25 – 35 Years</option>
                    <option>36 – 45 Years</option>
                    <option>46 – 55 Years</option>
                    <option>56+ Years</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold tracking-wider uppercase text-ink">
                    Financial Dependents
                  </span>
                  <select
                    value={dependents}
                    onChange={(e) => setDependents(e.target.value)}
                    className="rounded border border-line px-4 py-2.5 text-sm text-ink bg-white focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                  >
                    <option>None (Self Only)</option>
                    <option>1 – 2 Dependents</option>
                    <option>3+ Dependents / Joint Family</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold tracking-wider uppercase text-ink">
                    Existing Insurance Portfolio
                  </span>
                  <select
                    value={existingPortfolio}
                    onChange={(e) => setExistingPortfolio(e.target.value)}
                    className="rounded border border-line px-4 py-2.5 text-sm text-ink bg-white focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                  >
                    <option>No Active Investment-Linked Policies</option>
                    <option>Have Policies — Need Yield &amp; Gap Audit</option>
                    <option>Well Covered — Seeking Tax-Free Yield</option>
                  </select>
                </label>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-xl border border-line p-7 shadow-sm flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <h2 className="font-serif text-2xl font-bold text-navy-900">
                  02. Allocation Capacity &amp; Goals
                </h2>
                <span className="font-mono text-xs font-medium text-light-tertiary">
                  STEP 2 OF 3
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Monthly Investment Capacity
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        { value: 15000, label: '₹10k – ₹25k' },
                        { value: 35000, label: '₹25k – ₹50k' },
                        { value: 75000, label: '₹50k – ₹1L' },
                        { value: 150000, label: '₹1L+' },
                      ] as const
                    ).map((cap) => {
                      const active = selectedCapacity === cap.value;
                      return (
                        <button
                          key={cap.value}
                          type="button"
                          onClick={() => setSelectedCapacity(cap.value)}
                          className={`py-2.5 px-3 rounded font-mono text-xs font-medium tabular-nums transition-colors whitespace-nowrap ${
                            active
                              ? 'bg-navy-900 text-white'
                              : 'bg-navy-100 text-navy-900 hover:bg-line'
                          }`}
                        >
                          {cap.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Target Horizon
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {([10, 15, 20] as const).map((yrs) => {
                      const active = selectedHorizon === yrs;
                      return (
                        <button
                          key={yrs}
                          type="button"
                          onClick={() => setSelectedHorizon(yrs)}
                          className={`py-2.5 rounded font-mono text-xs font-medium tabular-nums transition-colors whitespace-nowrap ${
                            active
                              ? 'bg-navy-900 text-white'
                              : 'bg-navy-100 text-navy-900 hover:bg-line'
                          }`}
                        >
                          {yrs} Yrs
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Primary Objectives
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {OBJECTIVE_OPTIONS.map((obj) => (
                    <label
                      key={obj}
                      className="flex items-center gap-3 rounded border border-line p-3.5 cursor-pointer hover:bg-light-surface-container-low"
                    >
                      <input
                        type="checkbox"
                        checked={objectives.includes(obj)}
                        onChange={() => toggleObjective(obj)}
                        className="rounded text-navy-900 focus:ring-navy-900"
                      />
                      <span className="text-sm text-ink">{obj}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-xl border border-line p-7 shadow-sm flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <h2 className="font-serif text-2xl font-bold text-navy-900">
                  03. Report Delivery &amp; Consultation
                </h2>
                <span className="font-mono text-xs font-medium text-light-tertiary">
                  STEP 3 OF 3
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold tracking-wider uppercase text-ink">
                    Email Address
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="rounded border border-line px-4 py-2.5 text-sm text-ink focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold tracking-wider uppercase text-ink">
                    Phone / WhatsApp Number
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98200 00000"
                    className="rounded border border-line px-4 py-2.5 text-sm text-ink focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                  />
                </label>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="px-6 py-3.5 rounded bg-navy-900 text-white text-xs font-semibold tracking-wider hover:bg-navy-950 transition-colors shadow-sm"
                >
                  Submit Advisory Assessment
                </button>

                {formError && <span className="text-sm font-medium text-red-700">{formError}</span>}

                {submitted && (
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-success">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      Thank you! Your custom policy brief and illustration will arrive within 24
                      hours.
                    </span>
                  </span>
                )}
              </div>
            </div>
          </form>

          {/* Right 4 Columns: Live Diagnostic Preview Card (Navy + Gold) */}
          <aside className="lg:col-span-4 rounded-xl bg-navy-900 text-white p-7 shadow-xl border border-gold-500/40 flex flex-col gap-6 lg:sticky lg:top-24">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-gold-400">
                Live Diagnostic Preview
              </span>
              <span className="font-mono text-xs font-medium text-white">{activeConfig.tag}</span>
            </div>

            {initialPlan && (
              <div className="text-xs font-mono text-gold-400 border-b border-white/10 pb-2">
                Selected Plan Focus: {PLAN_LABELS[initialPlan]}
              </div>
            )}

            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-navy-100">
                Recommended Core Mix
              </span>
              <h2 className="font-serif text-2xl font-bold text-white mt-1 leading-snug">
                {activeConfig.strategy}
              </h2>
            </div>

            <div className="rounded-lg bg-navy-950/70 border border-gold-500/30 p-5 flex flex-col gap-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-gold-400">
                  Projected Maturity
                </span>
                <span className="font-serif text-2xl font-bold text-white tabular-nums">
                  ₹{maturity.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-navy-100">
                  Sec. 80C &amp; 10(10D) Shield
                </span>
                <span className="font-mono text-sm font-medium text-gold-400 tabular-nums">
                  ₹{tax.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-navy-100">
                  Target Life Cover
                </span>
                <span className="font-mono text-sm font-medium text-white tabular-nums">
                  ₹{cover.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <p className="text-sm text-navy-100 text-pretty leading-relaxed">{activeConfig.note}</p>
          </aside>
        </div>
      </section>
    </div>
  );
}
