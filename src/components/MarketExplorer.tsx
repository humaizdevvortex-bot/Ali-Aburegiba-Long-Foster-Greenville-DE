import { useState } from 'react';
import { ArrowUpRight, Compass, ExternalLink, MapPin } from 'lucide-react';
import {
  LICENSE_VERIFICATION_PORTALS,
  MARKET_LOCATIONS,
  MarketLocation,
  OFFICE_COVERAGE_SUMMARY,
} from '../data/agentData';

interface MarketExplorerProps {
  onSelectMarket: (market: MarketLocation) => void;
}

type StateFilter = 'ALL' | 'DE' | 'PA' | 'MD';

export default function MarketExplorer({ onSelectMarket }: MarketExplorerProps) {
  const [stateFilter, setStateFilter] = useState<StateFilter>('ALL');
  const [selectedId, setSelectedId] = useState<string>('greenville');

  const filteredLocations =
    stateFilter === 'ALL'
      ? MARKET_LOCATIONS
      : MARKET_LOCATIONS.filter((loc) => loc.state === stateFilter);

  const selectedLocation =
    MARKET_LOCATIONS.find((loc) => loc.id === selectedId) ?? MARKET_LOCATIONS[0];

  const handleStateTab = (filter: StateFilter) => {
    setStateFilter(filter);
    if (filter !== 'ALL') {
      const firstInState = MARKET_LOCATIONS.find((loc) => loc.state === filter);
      if (firstInState) {
        setSelectedId(firstInState.id);
      }
    }
  };

  return (
    <section id="markets" className="bg-[#F6F5F1] border-b border-[#DCD9D0] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#14453D] mb-2">
              Tri-State Market Coverage · DE · MD · PA
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#141A18] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              From Kennett Pike Estates to Philadelphia &amp; Cecil County.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter markets by state"
            className="inline-flex items-center p-1 bg-[#ECEAE3] border border-[#DCD9D0] self-start lg:self-auto overflow-x-auto"
          >
            {(
              [
                { key: 'ALL', label: 'All Tri-State' },
                { key: 'DE', label: 'Delaware (16)' },
                { key: 'PA', label: 'Pennsylvania (15)' },
                { key: 'MD', label: 'Maryland' },
              ] as { key: StateFilter; label: string }[]
            ).map((tab) => {
              const active = stateFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleStateTab(tab.key)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#14453D] text-[#F6F5F1]'
                      : 'text-[#4A5550] hover:text-[#141A18]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Tri-State Corridor SVG Map (7 columns) */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#DCD9D0] p-5 sm:p-7 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#ECEAE3] mb-4">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#141A18]">
                <Compass className="w-4 h-4 text-[#14453D]" />
                <span>Interactive Brandywine &amp; Mid-Atlantic Corridor Map</span>
              </div>
              <span className="text-xs text-[#5A6660]">Select any community node</span>
            </div>

            <div className="relative w-full bg-[#F6F5F1] border border-[#DCD9D0] overflow-hidden">
              <svg
                viewBox="0 0 460 365"
                className="w-full h-auto block"
                role="img"
                aria-label="Interactive map of Delaware, Maryland, and Pennsylvania communities served by Ali Aburegiba"
              >
                {/* Subtle cartographic grid lines */}
                <defs>
                  <pattern id="mapGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                    <path
                      d="M 32 0 L 0 0 0 32"
                      fill="none"
                      stroke="#14453D"
                      strokeOpacity="0.06"
                      strokeWidth="0.75"
                    />
                  </pattern>
                </defs>
                <rect width="460" height="365" fill="url(#mapGrid)" />

                {/* Approximate Tri-State Boundary Regions */}
                {/* Pennsylvania (North) */}
                <path
                  d="M 20 20 L 440 20 L 440 132 Q 330 155 245 142 Q 185 135 150 185 L 20 185 Z"
                  fill="#ECEAE3"
                  fillOpacity="0.55"
                  stroke="#C9C4B6"
                  strokeWidth="1"
                />
                {/* Delaware (Center/South East) */}
                <path
                  d="M 150 185 Q 185 135 245 142 Q 290 150 315 205 L 330 350 L 185 350 L 170 215 Z"
                  fill="#E4EBE8"
                  fillOpacity="0.7"
                  stroke="#14453D"
                  strokeOpacity="0.3"
                  strokeWidth="1"
                />
                {/* Maryland (West / Cecil County) */}
                <path
                  d="M 20 185 L 150 185 L 170 215 L 185 350 L 20 350 Z"
                  fill="#EDEAE0"
                  fillOpacity="0.55"
                  stroke="#C9C4B6"
                  strokeWidth="1"
                />

                {/* Delaware River & Brandywine Corridor Lines */}
                <path
                  d="M 412 40 Q 370 115 312 195 Q 296 245 322 350"
                  fill="none"
                  stroke="#14453D"
                  strokeOpacity="0.22"
                  strokeWidth="4"
                />
                <path
                  d="M 110 278 Q 200 225 275 180 Q 345 125 405 68"
                  fill="none"
                  stroke="#B4693E"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />

                {/* State Watermark Labels (Purposeful geographic identifiers) */}
                <text x="46" y="54" className="fill-[#6E7873] text-[10px] font-mono tracking-widest">
                  PENNSYLVANIA
                </text>
                <text x="46" y="330" className="fill-[#6E7873] text-[10px] font-mono tracking-widest">
                  MARYLAND
                </text>
                <text x="292" y="330" className="fill-[#14453D] text-[10px] font-mono tracking-widest opacity-80">
                  DELAWARE
                </text>

                {/* Community Nodes */}
                {MARKET_LOCATIONS.map((loc) => {
                  const isVisible = stateFilter === 'ALL' || loc.state === stateFilter;
                  const isSelected = loc.id === selectedLocation.id;
                  const labelOffsetRight = loc.id === 'elkton' || loc.id === 'hockessin' || loc.id === 'newark';
                  const labelX = labelOffsetRight ? loc.mapX - 10 : loc.mapX + 10;
                  const textAnchor = labelOffsetRight ? 'end' : 'start';

                  return (
                    <g
                      key={loc.id}
                      onClick={() => setSelectedId(loc.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${loc.name}, ${loc.state}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(loc.id);
                        }
                      }}
                      className={`cursor-pointer transition-opacity ${
                        isVisible ? 'opacity-100' : 'opacity-25'
                      }`}
                    >
                      {isSelected && (
                        <circle
                          cx={loc.mapX}
                          cy={loc.mapY}
                          r={14}
                          fill="#B4693E"
                          fillOpacity="0.18"
                          stroke="#B4693E"
                          strokeWidth="1"
                        />
                      )}
                      <circle
                        cx={loc.mapX}
                        cy={loc.mapY}
                        r={isSelected ? 6.5 : loc.isHeadquarters ? 5.5 : 4.5}
                        fill={isSelected ? '#B4693E' : loc.isHeadquarters ? '#14453D' : '#FFFFFF'}
                        stroke={isSelected ? '#141A18' : '#14453D'}
                        strokeWidth={isSelected ? '2' : '1.5'}
                      />
                      <text
                        x={labelX}
                        y={loc.mapY + 3.5}
                        textAnchor={textAnchor}
                        className={`text-[10.5px] font-sans ${
                          isSelected
                            ? 'fill-[#141A18] font-bold'
                            : 'fill-[#3D4742] font-medium'
                        }`}
                      >
                        {loc.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Quick Location Chips (Interactive Filter Buttons) */}
            <div className="mt-4 flex flex-wrap gap-2">
              {filteredLocations.map((loc) => {
                const active = loc.id === selectedLocation.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setSelectedId(loc.id)}
                    className={`px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#14453D] text-[#F6F5F1] border-[#14453D]'
                        : 'bg-[#F6F5F1] text-[#3D4742] border-[#DCD9D0] hover:border-[#14453D]'
                    }`}
                  >
                    {loc.name}, {loc.state}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Community Dossier + Office Footprint (5 columns) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[#FFFFFF] border border-[#DCD9D0] p-7 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#5A6660] pb-4 border-b border-[#ECEAE3] mb-5">
                  <span>
                    {selectedLocation.stateLabel} · {selectedLocation.corridor}
                  </span>
                  <span className="font-mono text-[#14453D] tabular-nums">
                    {selectedLocation.state}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4 mb-4">
                  <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141A18]">
                    {selectedLocation.name}, {selectedLocation.state}
                  </h3>
                  <MapPin className="w-5 h-5 text-[#B4693E] shrink-0 mt-1.5" />
                </div>

                <p className="text-base text-[#3D4742] leading-relaxed mb-6">
                  {selectedLocation.character}
                </p>

                <dl className="space-y-3.5 pt-5 border-t border-[#ECEAE3] text-sm">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[#5A6660] shrink-0">Typical Architecture</dt>
                    <dd className="text-right font-medium text-[#141A18]">
                      {selectedLocation.housingProfile}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[#5A6660] shrink-0">Greenville Proximity</dt>
                    <dd className="text-right font-mono text-xs sm:text-sm text-[#14453D] tabular-nums">
                      {selectedLocation.distanceFromGreenville}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[#5A6660] shrink-0">Est. Effective Tax Rate</dt>
                    <dd className="text-right font-mono text-xs sm:text-sm text-[#141A18] tabular-nums">
                      ~{selectedLocation.avgTaxRatePercent.toFixed(2)}% / yr
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 pt-5 border-t border-[#ECEAE3] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onSelectMarket(selectedLocation);
                    const contactEl = document.querySelector('#contact');
                    if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#B4693E] text-[#F6F5F1] hover:bg-[#995630] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Inquire About {selectedLocation.name}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <span className="text-xs text-[#5A6660]">
                  Private tours &amp; MLS alerts available
                </span>
              </div>
            </div>

            {/* Brokerage Market Footprint & License Verification Card */}
            <div className="bg-[#ECEAE3] border border-[#DCD9D0] p-6 sm:p-7">
              <h4 className="font-serif text-xl font-semibold text-[#141A18] mb-3">
                Greenville Office Footprint &amp; License Lookup
              </h4>
              <div className="space-y-2.5 text-xs sm:text-sm text-[#3D4742] mb-5">
                {OFFICE_COVERAGE_SUMMARY.map((row) => (
                  <div key={row.state} className="flex items-baseline gap-2.5">
                    <span className="font-mono font-semibold text-[#14453D] w-7 shrink-0">
                      {row.state}
                    </span>
                    <span className="font-medium text-[#141A18] shrink-0">{row.count}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#4A5550]">{row.highlights}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#D3CFC4]">
                <div className="text-xs text-[#5A6660] mb-2">
                  Verify active state credentials directly via official registries:
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {LICENSE_VERIFICATION_PORTALS.map((portal) => (
                    <a
                      key={portal.state}
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#14453D] hover:text-[#B4693E] underline underline-offset-4 transition-colors"
                    >
                      <span>{portal.agency}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
