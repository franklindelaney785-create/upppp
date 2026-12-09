import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CessiLogoMark } from './ClassicIcons';

interface NavbarProps {
  onOpenConsultation: () => void;
}

const NAV_ITEMS = [
  { label: 'Showcase', href: '#showcase' },
  { label: 'Estate Sales', href: '#estate-sales' },
  { label: 'Online Store', href: '#online-store' },
  { label: 'Concierge', href: '#concierge' },
  { label: 'About', href: '#about' },
];

export function Navbar({ onOpenConsultation }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#0F1914]/95 backdrop-blur-md text-[#FAF6EE] shadow-[0_12px_36px_rgba(5,10,7,0.34)]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 h-[76px] flex items-center justify-between gap-8">
        <a
          href="#top"
          className="flex items-center gap-3.5 text-[#FAF6EE] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DFC082]"
        >
          <CessiLogoMark className="w-8 h-8 shrink-0" />
          <span className="font-display text-[25px] font-medium tracking-[-0.01em] leading-none">
            Cessi Triplett
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-9">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] font-medium tracking-[0.01em] text-[#C4CEC6] hover:text-[#DFC082] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DFC082]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenConsultation}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13.5px] font-semibold text-[#0F1914] bg-[#DFC082] hover:bg-[#EBCE92] rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFC082]"
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#16241D] text-[#FAF6EE] hover:bg-[#22352B] transition-colors duration-150 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#14211A] px-6 py-5 space-y-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 px-3 rounded-lg text-[15px] font-medium text-[#DDE3DD] hover:bg-[#1E3127] hover:text-[#FAF6EE]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenConsultation();
            }}
            className="w-full py-3.5 px-5 text-[14px] font-semibold text-[#0F1914] bg-[#DFC082] hover:bg-[#EBCE92] rounded-lg cursor-pointer"
          >
            Book Consultation
          </button>
        </div>
      )}
    </header>
  );
}
