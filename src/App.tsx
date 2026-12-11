import { useState } from 'react';
import AdvisorySection from './components/AdvisorySection';
import AllInclusiveSection from './components/AllInclusiveSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import MarketExplorer from './components/MarketExplorer';
import Navbar from './components/Navbar';
import { MarketLocation } from './data/agentData';

export default function App() {
  const [selectedIntent, setSelectedIntent] = useState<'Buying' | 'Selling' | 'Renting'>('Buying');
  const [selectedMarketName, setSelectedMarketName] = useState<string>('Greenville, DE');
  const [estimateSummary, setEstimateSummary] = useState<string>('');

  const scrollToContact = () => {
    const el = document.querySelector('#contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectMarket = (market: MarketLocation) => {
    setSelectedMarketName(`${market.name}, ${market.state}`);
  };

  const handleApplyEstimate = (summary: string, targetState: 'DE' | 'MD' | 'PA') => {
    setSelectedIntent('Buying');
    setEstimateSummary(summary);
    if (targetState === 'DE') setSelectedMarketName('Greenville, DE');
    if (targetState === 'MD') setSelectedMarketName('Elkton, MD');
    if (targetState === 'PA') setSelectedMarketName('Kennett Square, PA');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F1] text-[#141A18]">
      <Navbar onScheduleClick={scrollToContact} />
      <main className="flex-1">
        <HeroSection onScheduleClick={scrollToContact} />
        <AdvisorySection onSelectIntent={(intent) => setSelectedIntent(intent)} />
        <MarketExplorer onSelectMarket={handleSelectMarket} />
        <AllInclusiveSection onApplyEstimate={handleApplyEstimate} />
        <ContactSection
          selectedIntent={selectedIntent}
          selectedMarketName={selectedMarketName}
          estimateSummary={estimateSummary}
        />
      </main>
      <Footer />
    </div>
  );
}
