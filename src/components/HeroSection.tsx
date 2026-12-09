import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  WpCartIcon,
  WpConciergeBellIcon,
  WpHandshakeIcon,
  WpHouseIcon,
} from './ClassicIcons';

interface HeroSectionProps {
  onOpenConsultation: () => void;
}

const SERVICE_PILLARS = [
  {
    id: 'estate-sales',
    href: '#estate-sales',
    title: 'Estate Sales',
    meta: 'Downsize · Declutter · Discover',
    icon: WpHouseIcon,
  },
  {
    id: 'online-store',
    href: '#online-store',
    title: 'Online Store',
    meta: 'Shop Curated Heirloom Finds',
    icon: WpCartIcon,
  },
  {
    id: 'concierge',
    href: '#concierge',
    title: 'Concierge Services',
    meta: 'Calm Room-by-Room Care',
    icon: WpConciergeBellIcon,
  },
  {
    id: 'values',
    href: '#about',
    title: 'Our Values',
    meta: 'Faith · Integrity · Care',
    icon: WpHandshakeIcon,
  },
];

export function HeroSection({ onOpenConsultation }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative bg-[#0F1914] text-[#FAF6EE] pt-10 pb-20 md:pt-14 md:pb-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 72% 20%, rgba(39, 66, 51, 0.42) 0%, rgba(15, 25, 20, 0) 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <h1
                className="font-display text-[50px] sm:text-[66px] xl:text-[80px] font-medium leading-[0.95] tracking-[-0.02em] text-[#FAF6EE]"
                style={{ textWrap: 'balance' }}
              >
                A Service with Purpose
              </h1>

              <p className="mt-5 font-display italic text-[28px] sm:text-[35px] font-medium text-[#DFC082] leading-tight">
                Buy · Sell · Simplify · Live Well
              </p>

              <p className="mt-5 text-[16px] leading-relaxed text-[#C4CEC6] max-w-[44ch]">
                Timeless estate stewardship, online heirloom finds, and calm concierge guidance for distinguished Springfield, Missouri homes.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-7">
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="inline-flex items-center gap-3 px-7 py-3.5 text-[14px] font-semibold text-[#0F1914] bg-[#DFC082] hover:bg-[#EBCE92] rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFC082]"
                >
                  <span>Let&apos;s Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="#showcase"
                  className="inline-flex items-center gap-2 py-2 text-[14.5px] font-medium text-[#FAF6EE] hover:text-[#DFC082] whitespace-nowrap shrink-0 transition-colors duration-150"
                >
                  <span>Explore Showcase</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="mt-12 pt-2 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
              <div>
                <p className="font-display text-[23px] font-medium text-[#FAF6EE] leading-tight">
                  Faith. Integrity. Service.
                </p>
                <p className="mt-1 text-[13.5px] text-[#A2B0A6]">
                  Springfield, Missouri · Greater Ozarks
                </p>
              </div>
              <blockquote className="text-[13.5px] leading-relaxed sm:text-right max-w-[38ch]">
                <p className="italic text-[#D8DFD9]">
                  &ldquo;Commit to the Lord whatever you do, and He will establish your plans.&rdquo;
                </p>
                <footer className="mt-1 font-medium text-[#DFC082]">Proverbs 16:3</footer>
              </blockquote>
            </div>
          </div>

          {/* Right Grand Estate Architecture Frame */}
          <div className="lg:col-span-6 relative aspect-[16/11] lg:aspect-[5/4.3] rounded-[16px] bg-[#16241D] overflow-hidden shadow-[0_32px_72px_rgba(4,9,6,0.52)]">
            <img
              src="/assets/photos/lux_hero_grand.jpg"
              alt="Grand vaulted limestone estate great room with bespoke chandelier, hearth, and curated seating"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to top, rgba(15, 25, 20, 0.88) 0%, rgba(15, 25, 20, 0) 100%)',
              }}
            />
            <div className="absolute inset-x-0 bottom-0 px-7 py-5 flex items-center justify-between text-[13px] font-medium text-[#EFE7D7]">
              <span>Rountree &amp; Highland Springs</span>
              <span className="text-[#DFC082]">Private Estate Curation</span>
            </div>
          </div>
        </div>

        {/* 4 Detached Heritage Emerald Cards — Large Unframed Classic Icons */}
        <div className="mt-14 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <a
                key={pillar.id}
                href={pillar.href}
                className="group rounded-[16px] bg-[#16241D] hover:bg-[#1E3127] p-7 lg:p-8 flex flex-col justify-between transition-colors duration-150 shadow-[0_14px_34px_rgba(4,9,6,0.24)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFC082]"
              >
                <div className="flex items-start justify-between gap-4">
                  <Icon className="w-12 h-12 text-[#DFC082] group-hover:text-[#FAF6EE] transition-colors duration-150" />
                  <ArrowUpRight className="w-4 h-4 text-[#8DA094] group-hover:text-[#DFC082] transition-colors duration-150" />
                </div>

                <div className="mt-8">
                  <h2 className="font-display text-[26px] font-medium text-[#FAF6EE] leading-tight">
                    {pillar.title}
                  </h2>
                  <p className="mt-1.5 text-[13.5px] font-medium text-[#A6B5AB]">{pillar.meta}</p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
