import { useState } from 'react';
import { ArrowUpRight, Phone } from 'lucide-react';
import { AGENT_PROFILE } from '../data/agentData';

interface HeroSectionProps {
  onScheduleClick: () => void;
}

export default function HeroSection({ onScheduleClick }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="relative bg-[#F6F5F1] architectural-grid border-b border-[#DCD9D0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#4A5550] mb-6">
                <span className="text-[#14453D] font-semibold">{AGENT_PROFILE.brokerage}</span>
                <span aria-hidden="true">·</span>
                <span>Licensed in DE, MD &amp; PA</span>
                <span aria-hidden="true">·</span>
                <span>Greenville Center</span>
              </div>

              <h1
                className="font-serif font-semibold text-[#141A18] tracking-tight leading-[1.06] mb-6"
                style={{
                  fontSize: 'clamp(2.35rem, 4.2vw, 3.85rem)',
                  textWrap: 'balance',
                }}
              >
                Thoughtful Guidance for{' '}
                <span className="italic font-medium text-[#14453D]">Brandywine Valley</span>{' '}
                &amp; Tri-State Homes.
              </h1>

              <p className="text-base sm:text-lg text-[#3D4742] leading-relaxed max-w-2xl mb-8">
                {AGENT_PROFILE.bioParagraph1}
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-10">
                <button
                  type="button"
                  onClick={onScheduleClick}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#F6F5F1] bg-[#B4693E] hover:bg-[#995630] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14453D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F5F1]"
                >
                  <span>Schedule a Consultation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  href={AGENT_PROFILE.cellHref}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#141A18] bg-[#ECEAE3] hover:bg-[#E2DFD5] border border-[#DCD9D0] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14453D]"
                >
                  <Phone className="w-4 h-4 text-[#14453D]" />
                  <span className="font-mono tabular-nums">{AGENT_PROFILE.cellPhone}</span>
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-[#DCD9D0] flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#4A5550]">
              <div>
                <span className="font-medium text-[#141A18]">{AGENT_PROFILE.addressLine1}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>{AGENT_PROFILE.addressLine2}</span>
              </div>
              <div className="font-mono tabular-nums text-xs text-[#4A5550]">
                Office {AGENT_PROFILE.officePhone} · {AGENT_PROFILE.email}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[380px] lg:min-h-[470px] bg-[#ECEAE3] border border-[#DCD9D0] p-3">
              {/* Architectural corner drafting ticks */}
              <span aria-hidden="true" className="absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2 border-[#14453D]" />
              <span aria-hidden="true" className="absolute -top-px -right-px w-3 h-3 border-t-2 border-r-2 border-[#14453D]" />
              <span aria-hidden="true" className="absolute -bottom-px -left-px w-3 h-3 border-b-2 border-l-2 border-[#14453D]" />
              <span aria-hidden="true" className="absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2 border-[#14453D]" />

              <div className="relative w-full h-full aspect-[3/4] lg:aspect-auto overflow-hidden bg-[#101E1B]">
                {!imageError ? (
                  <img
                    src={AGENT_PROFILE.portraitPath}
                    alt="Ali Aburegiba, Licensed Real Estate Salesperson with Long & Foster Greenville, DE"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-[50%_18%]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#14453D] to-[#101E1B] text-[#F6F5F1]">
                    <span className="font-serif text-5xl font-semibold tracking-tight mb-2">AA</span>
                    <span className="text-sm font-medium text-[#DCD9D0]">Ali Aburegiba</span>
                    <span className="text-xs text-[#A3B1AC] mt-1">Long &amp; Foster Greenville, DE</span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#101E1B]/85 via-[#101E1B]/10 to-transparent"
                />

                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-[#F6F5F1]">
                  <div className="text-xs font-mono tracking-wide text-[#E5C1A8] mb-1">
                    {AGENT_PROFILE.title} · Team Wilson Directory
                  </div>
                  <div className="font-serif text-2xl sm:text-3xl font-semibold leading-tight">
                    {AGENT_PROFILE.fullName}
                  </div>
                  <div className="text-xs sm:text-sm text-[#D5DDD9] mt-1">
                    Long &amp; Foster Real Estate · 3801 Kennett Pike
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column credential strip below hero split */}
        <div className="mt-10 lg:mt-12 grid grid-cols-2 lg:grid-cols-4 border border-[#DCD9D0] bg-[#FFFFFF]">
          <div className="p-5 sm:p-6 border-b lg:border-b-0 border-r border-[#DCD9D0]">
            <div className="text-xs font-medium text-[#5A6660] mb-1.5">Active Tri-State Licenses</div>
            <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#141A18] tabular-nums">
              DE · MD · PA
            </div>
            <div className="text-xs text-[#4A5550] mt-1">Cross-border representation</div>
          </div>

          <div className="p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#DCD9D0]">
            <div className="text-xs font-medium text-[#5A6660] mb-1.5">Mid-Atlantic Footprint</div>
            <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#141A18] tabular-nums">
              32+ Communities
            </div>
            <div className="text-xs text-[#4A5550] mt-1">16 DE · 15 PA · Elkton MD</div>
          </div>

          <div className="p-5 sm:p-6 border-r border-[#DCD9D0]">
            <div className="text-xs font-medium text-[#5A6660] mb-1.5">All-Inclusive Network</div>
            <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#141A18] tabular-nums">
              5 Core Disciplines
            </div>
            <div className="text-xs text-[#4A5550] mt-1">Mortgage, inspection, insurance &amp; more</div>
          </div>

          <div className="p-5 sm:p-6">
            <div className="text-xs font-medium text-[#5A6660] mb-1.5">Direct Line</div>
            <div className="font-mono text-xl sm:text-2xl font-medium text-[#14453D] tabular-nums">
              {AGENT_PROFILE.cellPhone}
            </div>
            <div className="text-xs text-[#4A5550] mt-1">Office {AGENT_PROFILE.officePhone}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
