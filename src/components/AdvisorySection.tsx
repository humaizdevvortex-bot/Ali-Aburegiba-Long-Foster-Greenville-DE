import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ADVISORY_PILLARS, AGENT_PROFILE } from '../data/agentData';

type IntentType = 'Buying' | 'Selling' | 'Renting';

interface AdvisorySectionProps {
  onSelectIntent: (intent: IntentType) => void;
}

export default function AdvisorySection({ onSelectIntent }: AdvisorySectionProps) {
  const [activeIntent, setActiveIntent] = useState<IntentType>('Buying');

  const activePillar =
    ADVISORY_PILLARS.find((pillar) => pillar.intent === activeIntent) ?? ADVISORY_PILLARS[0];

  const handleProceedWithIntent = () => {
    onSelectIntent(activeIntent);
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="advisory"
      className="bg-[#101E1B] text-[#F6F5F1] architectural-grid-dark border-b border-white/10 py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#E5C1A8] mb-3">
              Advisory Practice · Long &amp; Foster Greenville
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F6F5F1] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              One Point of Contact From First Walkthrough to Settlement Day.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Select real estate service focus"
            className="inline-flex items-center p-1 bg-[#182B27] border border-white/15 self-start lg:self-auto"
          >
            {(['Buying', 'Selling', 'Renting'] as IntentType[]).map((intent) => {
              const isActive = activeIntent === intent;
              return (
                <button
                  key={intent}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIntent(intent)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#B4693E] text-[#F6F5F1]'
                      : 'text-[#C6D1CD] hover:text-[#F6F5F1]'
                  }`}
                >
                  {intent}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Architectural Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Primary Featured Interactive Pillar (7 columns) */}
          <div className="lg:col-span-7 bg-[#162723] border border-white/12 p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-white/10">
                <span className="font-mono text-sm text-[#E5C1A8] tabular-nums">
                  {activePillar.number}. {activePillar.intent} Strategy
                </span>
                <span className="text-xs text-[#B8C4BF]">DE · MD · PA</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F6F5F1] mb-4">
                {activePillar.title}
              </h3>

              <p className="text-[#D4DDD9] text-base leading-relaxed mb-8 max-w-2xl">
                {activePillar.summary}
              </p>

              <ul className="space-y-3.5 mb-8">
                {activePillar.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#EAEFE9]">
                    <Check className="w-4 h-4 text-[#E5C1A8] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs sm:text-sm text-[#B8C4BF]">
                Coordinated directly with Ali Aburegiba and Long &amp; Foster specialists
              </div>
              <button
                type="button"
                onClick={handleProceedWithIntent}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#F6F5F1] text-[#101E1B] hover:bg-[#E5C1A8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Plan Your {activeIntent} Move</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Architectural Blueprint Card + Philosophy Statement (5 columns) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[#162723] border border-white/12 p-6 sm:p-7">
              <div className="flex items-center justify-between text-xs text-[#B8C4BF] mb-4">
                <span>Kennett Pike Advisory Framework</span>
                <span className="font-mono tabular-nums">SUITE D200</span>
              </div>

              {/* Custom Architectural Elevation Line Drawing SVG */}
              <svg
                viewBox="0 0 420 170"
                className="w-full h-36 sm:h-40 text-[#E5C1A8]"
                fill="none"
                aria-label="Architectural residential elevation blueprint"
              >
                <line x1="12" y1="152" x2="408" y2="152" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
                <rect x="44" y="68" width="150" height="84" stroke="currentColor" strokeOpacity="0.8" strokeWidth="1.2" />
                <polygon points="34,68 119,22 204,68" stroke="currentColor" strokeWidth="1.4" />
                <rect x="194" y="84" width="182" height="68" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.2" />
                <polygon points="194,84 285,42 376,84" stroke="currentColor" strokeOpacity="0.8" strokeWidth="1.2" />
                <rect x="103" y="106" width="32" height="46" stroke="currentColor" strokeWidth="1.2" />
                <rect x="64" y="88" width="22" height="28" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
                <rect x="152" y="88" width="22" height="28" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
                <rect x="224" y="100" width="36" height="32" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
                <rect x="280" y="100" width="36" height="32" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
                <rect x="334" y="96" width="26" height="56" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
                <line x1="119" y1="10" x2="119" y2="22" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="3 3" />
                <line x1="285" y1="24" x2="285" y2="42" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="3 3" />
              </svg>

              <p className="text-sm text-[#D4DDD9] leading-relaxed mt-3">
                {AGENT_PROFILE.bioParagraph2}
              </p>
            </div>

            <div className="bg-[#1C322D] border border-white/12 p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <p className="font-serif italic text-xl sm:text-2xl text-[#F6F5F1] leading-snug">
                “No more juggling between different service providers or navigating complex paperwork alone — we’re one team in lockstep with your every move.”
              </p>
              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#C6D1CD]">
                <span>{AGENT_PROFILE.fullName} · {AGENT_PROFILE.teamAffiliation}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Clean 3-number index strip below */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {ADVISORY_PILLARS.map((pillar) => {
            const selected = pillar.intent === activeIntent;
            return (
              <button
                key={pillar.number}
                type="button"
                onClick={() => setActiveIntent(pillar.intent)}
                className={`text-left p-6 border transition-colors cursor-pointer ${
                  selected
                    ? 'bg-[#1D3530] border-[#B4693E]'
                    : 'bg-[#142320] border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono text-[#E5C1A8] mb-2">
                  <span>{pillar.number}. {pillar.intent}</span>
                  <span>{selected ? 'Active Focus' : 'View Focus'}</span>
                </div>
                <div className="font-serif text-xl font-semibold text-[#F6F5F1]">
                  {pillar.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
