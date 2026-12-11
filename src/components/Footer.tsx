import { AGENT_PROFILE, LICENSE_VERIFICATION_PORTALS } from '../data/agentData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#101E1B] text-[#C6D1CD] py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/12">
          <div className="md:col-span-5">
            <div className="font-serif text-3xl font-semibold text-[#F6F5F1] mb-2">
              {AGENT_PROFILE.fullName}
            </div>
            <p className="text-sm text-[#C6D1CD] mb-3">
              {AGENT_PROFILE.brokerage} · {AGENT_PROFILE.teamAffiliation}
            </p>
            <p className="text-xs text-[#9AA9A4] leading-relaxed max-w-md">
              {AGENT_PROFILE.fullAddress} · Direct Cell:{' '}
              <a href={AGENT_PROFILE.cellHref} className="font-mono text-[#E5C1A8] hover:underline">
                {AGENT_PROFILE.cellPhone}
              </a>{' '}
              · Office:{' '}
              <a href={AGENT_PROFILE.officeHref} className="font-mono text-[#F6F5F1] hover:underline">
                {AGENT_PROFILE.officePhone}
              </a>
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs font-medium text-[#E5C1A8] mb-3">Sections</div>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#advisory" className="hover:text-[#F6F5F1] transition-colors">
                  Advisory Services
                </a>
              </li>
              <li>
                <a href="#markets" className="hover:text-[#F6F5F1] transition-colors">
                  Tri-State Markets
                </a>
              </li>
              <li>
                <a href="#all-inclusive" className="hover:text-[#F6F5F1] transition-colors">
                  All-Inclusive Partners
                </a>
              </li>
              <li>
                <a href="#estimator" className="hover:text-[#F6F5F1] transition-colors">
                  Payment Estimator
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#F6F5F1] transition-colors">
                  Schedule Consultation
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs font-medium text-[#E5C1A8] mb-3">
              Licensure &amp; State Verification
            </div>
            <p className="text-xs text-[#9AA9A4] leading-relaxed mb-3">
              Active real estate salesperson licenses in Delaware (DE), Maryland (MD), and Pennsylvania (PA). Official state license numbers can be verified via:
            </p>
            <ul className="space-y-1.5 text-xs">
              {LICENSE_VERIFICATION_PORTALS.map((portal) => (
                <li key={portal.state}>
                  <a
                    href={portal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#DCE5E1] hover:text-[#E5C1A8] underline underline-offset-4 transition-colors"
                  >
                    {portal.agency}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8D9C97]">
          <div className="flex items-center gap-3">
            {/* Equal Housing Opportunity Inline SVG */}
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 text-[#E5C1A8] shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-label="Equal Housing Opportunity"
            >
              <path d="M3 10.5L12 3l9 7.5" />
              <path d="M5 9.5V20h14V9.5" />
              <line x1="9" y1="13.5" x2="15" y2="13.5" />
              <line x1="9" y1="16.5" x2="15" y2="16.5" />
            </svg>
            <span>Equal Housing Opportunity · {currentYear} Ali Aburegiba</span>
          </div>
          <div>Long &amp; Foster Real Estate, Inc. · Greenville, Delaware</div>
        </div>
      </div>
    </footer>
  );
}
