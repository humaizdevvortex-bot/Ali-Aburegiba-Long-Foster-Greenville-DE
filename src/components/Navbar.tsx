import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onScheduleClick: () => void;
}

const NAV_LINKS = [
  { label: 'Advisory', href: '#advisory' },
  { label: 'Markets', href: '#markets' },
  { label: 'All-Inclusive', href: '#all-inclusive' },
  { label: 'Estimator', href: '#estimator' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onScheduleClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F6F5F1]/92 backdrop-blur-md border-b border-[#DCD9D0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-serif text-2xl font-semibold tracking-tight text-[#141A18] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14453D]"
        >
          Ali Aburegiba
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#4A5550] hover:text-[#14453D] underline-offset-8 hover:underline decoration-[#B4693E] decoration-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14453D]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onScheduleClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#F6F5F1] bg-[#14453D] hover:bg-[#0E332D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4693E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F5F1]"
          >
            Schedule Consultation
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 border border-[#DCD9D0] text-[#141A18] hover:bg-[#ECEAE3] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#F6F5F1] border-b border-[#DCD9D0] px-4 py-4 space-y-2">
          {NAV_LINKS.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleNavClick(item.href)}
              className="block w-full text-left px-3 py-2.5 text-base font-medium text-[#141A18] hover:bg-[#ECEAE3] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onScheduleClick();
            }}
            className="w-full mt-2 px-4 py-3 text-sm font-medium text-[#F6F5F1] bg-[#14453D] hover:bg-[#0E332D] transition-colors cursor-pointer"
          >
            Schedule Consultation
          </button>
        </div>
      )}
    </header>
  );
}
