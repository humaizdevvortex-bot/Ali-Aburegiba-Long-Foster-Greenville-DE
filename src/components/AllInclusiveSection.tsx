import { useMemo, useState } from 'react';
import { ArrowUpRight, Calculator, Phone } from 'lucide-react';
import { PARTNER_SPECIALISTS, PartnerSpecialist } from '../data/agentData';

interface AllInclusiveSectionProps {
  onApplyEstimate: (summary: string, targetState: 'DE' | 'MD' | 'PA') => void;
}

type PartnerFilter = 'All' | 'Mortgage' | 'Insurance' | 'Inspections';

const STATE_TAX_DEFAULTS: Record<'DE' | 'MD' | 'PA', { label: string; rate: number }> = {
  DE: { label: 'Delaware (~0.58%)', rate: 0.58 },
  MD: { label: 'Maryland (~1.05%)', rate: 1.05 },
  PA: { label: 'Pennsylvania (~1.48%)', rate: 1.48 },
};

export default function AllInclusiveSection({ onApplyEstimate }: AllInclusiveSectionProps) {
  const [partnerFilter, setPartnerFilter] = useState<PartnerFilter>('All');

  // Interactive Monthly Payment Estimator State
  const [homePrice, setHomePrice] = useState<number>(525000);
  const [downPaymentPct, setDownPaymentPct] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(6.35);
  const [loanTermYears, setLoanTermYears] = useState<15 | 30>(30);
  const [taxState, setTaxState] = useState<'DE' | 'MD' | 'PA'>('DE');

  const filteredPartners = useMemo(() => {
    if (partnerFilter === 'All') return PARTNER_SPECIALISTS;
    return PARTNER_SPECIALISTS.filter((p) => p.serviceArea === partnerFilter);
  }, [partnerFilter]);

  const estimate = useMemo(() => {
    const downPaymentAmount = Math.round(homePrice * (downPaymentPct / 100));
    const loanPrincipal = Math.max(0, homePrice - downPaymentAmount);
    const monthlyRate = interestRate / 100 / 12;
    const totalPayments = loanTermYears * 12;

    let principalAndInterest = 0;
    if (monthlyRate > 0) {
      const factor = Math.pow(1 + monthlyRate, totalPayments);
      principalAndInterest = (loanPrincipal * (monthlyRate * factor)) / (factor - 1);
    } else if (totalPayments > 0) {
      principalAndInterest = loanPrincipal / totalPayments;
    }

    const monthlyTax = (homePrice * (STATE_TAX_DEFAULTS[taxState].rate / 100)) / 12;
    const monthlyInsurance = (homePrice * 0.0032) / 12;
    const totalMonthly = principalAndInterest + monthlyTax + monthlyInsurance;

    return {
      downPaymentAmount,
      loanPrincipal,
      principalAndInterest: Math.round(principalAndInterest),
      monthlyTax: Math.round(monthlyTax),
      monthlyInsurance: Math.round(monthlyInsurance),
      totalMonthly: Math.round(totalMonthly),
    };
  }, [homePrice, downPaymentPct, interestRate, loanTermYears, taxState]);

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val);

  const renderPhoneRow = (specialist: PartnerSpecialist) => {
    if (specialist.directPhone) {
      return (
        <a
          href={`tel:+1${specialist.directPhone.replace(/\D/g, '')}`}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#14453D] hover:text-[#B4693E] tabular-nums transition-colors"
        >
          <Phone className="w-3.5 h-3.5" />
          <span>{specialist.directPhone}</span>
        </a>
      );
    }
    return (
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs tabular-nums">
        {specialist.cellPhone && (
          <a
            href={`tel:+1${specialist.cellPhone.replace(/\D/g, '')}`}
            className="inline-flex items-center gap-1.5 text-[#14453D] hover:text-[#B4693E] transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Cell {specialist.cellPhone}</span>
          </a>
        )}
        {specialist.officePhone && (
          <a
            href={`tel:+1${specialist.officePhone.replace(/\D/g, '')}`}
            className="text-[#4A5550] hover:text-[#141A18] transition-colors"
          >
            Office {specialist.officePhone}
          </a>
        )}
      </div>
    );
  };

  const handleUseScenario = () => {
    const summary = `Estimated ${taxState} purchase scenario: ${formatCurrency(homePrice)} home, ${downPaymentPct}% down (${formatCurrency(estimate.downPaymentAmount)}), ${loanTermYears}-yr at ${interestRate.toFixed(2)}% (~${formatCurrency(estimate.totalMonthly)}/mo est.).`;
    onApplyEstimate(summary, taxState);
    const contactEl = document.querySelector('#contact');
    if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="all-inclusive" className="bg-[#ECEAE3] border-b border-[#DCD9D0] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Partner Specialist Directory */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#14453D] mb-2">
              Long &amp; Foster’s All-Inclusive Real Estate Experience
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#141A18] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Affiliated Mortgage, Insurance &amp; Inspection Specialists.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter partner specialists by discipline"
            className="inline-flex items-center p-1 bg-[#F6F5F1] border border-[#DCD9D0] self-start lg:self-auto overflow-x-auto"
          >
            {(['All', 'Mortgage', 'Insurance', 'Inspections'] as PartnerFilter[]).map((tab) => {
              const active = partnerFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPartnerFilter(tab)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#14453D] text-[#F6F5F1]'
                      : 'text-[#4A5550] hover:text-[#141A18]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {filteredPartners.map((specialist) => (
            <article
              key={specialist.id}
              className="bg-[#FFFFFF] border border-[#DCD9D0] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#5A6660] pb-3.5 border-b border-[#ECEAE3] mb-4">
                  <span className="font-semibold text-[#B4693E]">{specialist.serviceArea}</span>
                  <span>{specialist.company}</span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-[#141A18]">
                  {specialist.contactName}
                </h3>
                <div className="text-sm font-medium text-[#4A5550] mt-0.5">
                  {specialist.role}
                  {specialist.nmlsrId && (
                    <span className="font-mono text-xs text-[#5A6660] ml-2 tabular-nums">
                      · NMLSR ID: {specialist.nmlsrId}
                    </span>
                  )}
                </div>

                <p className="text-sm text-[#4A5550] leading-relaxed mt-3 mb-5">
                  {specialist.focusNote}
                </p>
              </div>

              <div className="pt-4 border-t border-[#ECEAE3]">{renderPhoneRow(specialist)}</div>
            </article>
          ))}

          {/* 6th architectural summary tile when viewing All */}
          {partnerFilter === 'All' && (
            <div className="bg-[#14453D] text-[#F6F5F1] border border-[#14453D] p-6 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono text-[#E5C1A8] pb-3.5 border-b border-white/15 mb-4">
                  Settlement &amp; Moving Coordination
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[#F6F5F1] mb-3">
                  Aligned Through Closing Day
                </h3>
                <p className="text-sm text-[#DCE5E1] leading-relaxed">
                  In addition to mortgage, insurance, and inspections, Long &amp; Foster’s settlement and moving specialists coordinate directly with Ali so timelines, title work, and move-in logistics stay on track.
                </p>
              </div>
              <div className="pt-4 border-t border-white/15 text-xs text-[#E5C1A8]">
                Single-team coordination · Zero extra guesswork
              </div>
            </div>
          )}
        </div>

        {/* Interactive Tri-State Monthly Payment Estimator */}
        <div
          id="estimator"
          className="bg-[#FFFFFF] border border-[#DCD9D0] p-6 sm:p-8 lg:p-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#ECEAE3] mb-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#14453D] mb-1.5">
                <Calculator className="w-4 h-4" />
                <span>Tri-State Purchase Planning Tool</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#141A18]">
                Monthly Payment &amp; State Tax Estimator
              </h3>
            </div>

            <div className="inline-flex items-center p-1 bg-[#F6F5F1] border border-[#DCD9D0] self-start lg:self-auto">
              {(['DE', 'MD', 'PA'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setTaxState(st)}
                  className={`px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    taxState === st
                      ? 'bg-[#14453D] text-[#F6F5F1]'
                      : 'text-[#4A5550] hover:text-[#141A18]'
                  }`}
                >
                  {STATE_TAX_DEFAULTS[st].label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Controls */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="home-price" className="text-sm font-medium text-[#141A18]">
                    Target Home Price
                  </label>
                  <span className="font-mono text-base font-medium text-[#14453D] tabular-nums">
                    {formatCurrency(homePrice)}
                  </span>
                </div>
                <input
                  id="home-price"
                  type="range"
                  min={200000}
                  max={1750000}
                  step={5000}
                  value={homePrice}
                  onChange={(e) => setHomePrice(Number(e.target.value))}
                  className="w-full accent-[#14453D] cursor-pointer"
                />
                <div className="flex justify-between text-xs font-mono text-[#5A6660] mt-1 tabular-nums">
                  <span>$200k</span>
                  <span>$975k</span>
                  <span>$1.75M</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="down-payment" className="block text-sm font-medium text-[#141A18] mb-2">
                    Down Payment ({downPaymentPct}%)
                  </label>
                  <input
                    id="down-payment"
                    type="number"
                    min={3}
                    max={60}
                    step={1}
                    value={downPaymentPct}
                    onChange={(e) => {
                      const val = Math.min(60, Math.max(0, Number(e.target.value) || 0));
                      setDownPaymentPct(val);
                    }}
                    className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-[#F6F5F1] border border-[#DCD9D0] text-[#141A18] focus:outline-none focus:border-[#14453D]"
                  />
                </div>

                <div>
                  <label htmlFor="interest-rate" className="block text-sm font-medium text-[#141A18] mb-2">
                    Est. Interest Rate (%)
                  </label>
                  <input
                    id="interest-rate"
                    type="number"
                    min={2.5}
                    max={11}
                    step={0.05}
                    value={interestRate}
                    onChange={(e) => {
                      const val = Math.min(12, Math.max(1, Number(e.target.value) || 0));
                      setInterestRate(val);
                    }}
                    className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-[#F6F5F1] border border-[#DCD9D0] text-[#141A18] focus:outline-none focus:border-[#14453D]"
                  />
                </div>

                <div>
                  <span className="block text-sm font-medium text-[#141A18] mb-2">Loan Term</span>
                  <div className="grid grid-cols-2 border border-[#DCD9D0] bg-[#F6F5F1] p-0.5">
                    {([30, 15] as const).map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setLoanTermYears(term)}
                        className={`py-2 text-xs font-mono font-medium transition-colors cursor-pointer ${
                          loanTermYears === term
                            ? 'bg-[#14453D] text-[#F6F5F1]'
                            : 'text-[#4A5550] hover:text-[#141A18]'
                        }`}
                      >
                        {term} Yr
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#5A6660] leading-relaxed">
                Illustrative planning estimate only. Contact Mark Makowski (Prosperity Home Mortgage, NMLSR ID: 1074376) at{' '}
                <a href="tel:+16109306525" className="font-mono text-[#14453D] underline underline-offset-2">
                  610-930-6525
                </a>{' '}
                for formal pre-approval and exact county tax figures.
              </p>
            </div>

            {/* Output Breakdown */}
            <div className="lg:col-span-5 bg-[#F6F5F1] border border-[#DCD9D0] p-6 sm:p-7">
              <div className="text-xs font-medium text-[#5A6660] mb-1">
                Estimated Monthly Payment ({taxState})
              </div>
              <div className="font-serif text-4xl sm:text-5xl font-semibold text-[#141A18] tabular-nums mb-5">
                {formatCurrency(estimate.totalMonthly)}
                <span className="text-base font-sans font-normal text-[#5A6660]"> / mo</span>
              </div>

              <dl className="space-y-3 pt-4 border-t border-[#DCD9D0] text-sm mb-6">
                <div className="flex items-center justify-between">
                  <dt className="text-[#4A5550]">Principal &amp; Interest</dt>
                  <dd className="font-mono font-medium text-[#141A18] tabular-nums">
                    {formatCurrency(estimate.principalAndInterest)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#4A5550]">Est. Property Tax ({taxState})</dt>
                  <dd className="font-mono font-medium text-[#141A18] tabular-nums">
                    {formatCurrency(estimate.monthlyTax)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#4A5550]">Est. Homeowners Insurance</dt>
                  <dd className="font-mono font-medium text-[#141A18] tabular-nums">
                    {formatCurrency(estimate.monthlyInsurance)}
                  </dd>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-[#DCD9D0]">
                  <dt className="text-[#4A5550]">Down Payment ({downPaymentPct}%)</dt>
                  <dd className="font-mono text-[#14453D] font-medium tabular-nums">
                    {formatCurrency(estimate.downPaymentAmount)}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleUseScenario}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#B4693E] text-[#F6F5F1] hover:bg-[#995630] transition-colors cursor-pointer"
              >
                <span>Send Scenario to Ali &amp; Financing Team</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
