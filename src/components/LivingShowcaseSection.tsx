import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, ShoppingBag, X } from 'lucide-react';
import { formatCurrency } from '../../shared/catalog';
import type { StoreItem } from '../../shared/types';

interface LivingShowcaseSectionProps {
  suites: StoreItem[];
  onAddToCart: (item: StoreItem) => void;
}

export function LivingShowcaseSection({ suites, onAddToCart }: LivingShowcaseSectionProps) {
  const [activeSuite, setActiveSuite] = useState<StoreItem | null>(null);

  if (suites.length === 0) return null;

  const lead = suites[0];
  const secondary = suites.slice(1, 4);

  return (
    <section
      id="showcase"
      className="py-24 md:py-32 bg-[#FBF8F2] text-[#141D18]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[700px]">
            <h2
              className="font-display text-[42px] sm:text-[58px] lg:text-[66px] font-medium leading-[0.98] tracking-[-0.02em] text-[#141D18]"
              style={{ textWrap: 'balance' }}
            >
              Curated Living &amp; Estate Showcase
            </h2>
            <p className="mt-4 text-[16px] text-[#455049]">
              Sunlit Springfield living rooms, formal dining suites, and primary bedroom sanctuaries staged ready to inspect.
            </p>
          </div>

          <a
            href="#online-store"
            className="inline-flex items-center gap-2.5 text-[14px] font-semibold text-[#1F3A2B] hover:text-[#9A7434] whitespace-nowrap shrink-0 transition-colors duration-150"
          >
            <span>Browse All Antiques &amp; Decor</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Asymmetric Editorial Bento Composition — Zero Wireframe Borders */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <article className="lg:col-span-7 flex flex-col">
            <button
              type="button"
              onClick={() => setActiveSuite(lead)}
              aria-label={`Inspect ${lead.name}`}
              className="group relative flex-1 min-h-[380px] lg:min-h-[560px] rounded-[16px] overflow-hidden bg-[#EFE7D7] shadow-[0_24px_56px_rgba(15,25,20,0.09)] cursor-pointer text-left block w-full"
            >
              <img
                src={lead.imageUrl}
                alt={lead.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-44 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to top, rgba(15, 25, 20, 0.90) 0%, rgba(15, 25, 20, 0.48) 55%, rgba(15, 25, 20, 0) 100%)',
                }}
              />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-[12.5px] font-medium text-[#DFC082]">
                    {lead.era}
                  </p>
                  <h3 className="mt-1.5 font-display text-[28px] sm:text-[34px] font-medium text-[#FAF6EE] leading-tight">
                    {lead.name}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#FAF6EE] tabular-nums shrink-0">
                  <span>{formatCurrency(lead.price)}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#DFC082]" />
                </span>
              </div>
            </button>
          </article>

          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {secondary.map((suite) => (
              <article key={suite.id} className="flex-1">
                <button
                  type="button"
                  onClick={() => setActiveSuite(suite)}
                  aria-label={`Inspect ${suite.name}`}
                  className="group h-full w-full rounded-[16px] bg-[#FFFFFF] hover:bg-[#FDFCF9] p-4 sm:p-5 flex flex-col sm:flex-row items-stretch gap-5 shadow-[0_14px_40px_rgba(15,25,20,0.06)] transition-colors duration-150 cursor-pointer text-left"
                >
                  <div className="sm:w-44 aspect-[4/3] sm:aspect-square rounded-[10px] overflow-hidden bg-[#EFE7D7] shrink-0">
                    <img
                      src={suite.imageUrl}
                      alt={suite.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                      <p className="text-[12px] font-semibold text-[#9A7434]">{suite.category}</p>
                      <h3 className="mt-1 font-display text-[22px] sm:text-[24px] font-medium text-[#141D18] leading-snug">
                        {suite.name}
                      </h3>
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-3">
                      <span className="text-[17px] font-semibold text-[#141D18] tabular-nums">
                        {formatCurrency(suite.price)}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1F3A2B] group-hover:text-[#9A7434]">
                        <span>Inspect Suite</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Suite Inspection & Reservation Modal */}
      {activeSuite && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="showcase-modal-title"
        >
          <div className="w-full max-w-[880px] rounded-[16px] bg-[#0F1914] text-[#FAF6EE] overflow-hidden my-auto shadow-2xl">
            <div className="flex items-center justify-between px-7 py-5 bg-[#16241D]">
              <p className="text-[13px] font-medium text-[#DFC082]">
                {activeSuite.category} · {activeSuite.era}
              </p>
              <button
                type="button"
                onClick={() => setActiveSuite(null)}
                aria-label="Close suite preview"
                className="w-10 h-10 rounded-lg inline-flex items-center justify-center bg-[#21342B] text-[#FAF6EE] hover:bg-[#2A4236] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center max-h-[84vh] overflow-y-auto">
              <div className="md:col-span-6 aspect-[4/3] rounded-[12px] overflow-hidden bg-[#16241D]">
                <img
                  src={activeSuite.imageUrl}
                  alt={activeSuite.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="md:col-span-6 flex flex-col justify-between space-y-6">
                <div>
                  <h3
                    id="showcase-modal-title"
                    className="font-display text-[32px] font-medium text-[#FAF6EE] leading-tight"
                  >
                    {activeSuite.name}
                  </h3>
                  <p className="mt-2 text-[22px] font-semibold text-[#DFC082] tabular-nums">
                    {formatCurrency(activeSuite.price)}
                  </p>
                  <p className="mt-4 text-[14.5px] leading-relaxed text-[#C4CEC6]">
                    {activeSuite.description}
                  </p>

                  <dl className="mt-6 rounded-[12px] bg-[#16241D] p-4 space-y-2.5 text-[13.5px]">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#9AA89E]">Scale</dt>
                      <dd className="text-[#FAF6EE] font-medium text-right tabular-nums">
                        {activeSuite.dimensions}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#9AA89E]">Condition</dt>
                      <dd className="text-[#FAF6EE] font-medium text-right">
                        {activeSuite.condition}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#9AA89E]">Residence</dt>
                      <dd className="text-[#FAF6EE] font-medium text-right">
                        {activeSuite.provenance}
                      </dd>
                    </div>
                  </dl>
                </div>

                <button
                  type="button"
                  disabled={activeSuite.inStock <= 0}
                  onClick={() => {
                    onAddToCart(activeSuite);
                    setActiveSuite(null);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 text-[14px] font-semibold text-[#0F1914] bg-[#DFC082] hover:bg-[#EBCE92] disabled:opacity-50 rounded-lg cursor-pointer transition-colors duration-150"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>
                    {activeSuite.inStock <= 0
                      ? 'Suite Reserved'
                      : `Add Suite to Bag — ${formatCurrency(activeSuite.price)}`}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
