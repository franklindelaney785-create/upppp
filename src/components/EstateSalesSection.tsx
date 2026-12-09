import React, { useState } from 'react';
import { ArrowRight, Calendar, Check, MapPin, Users, X } from 'lucide-react';
import { filterEstateSales } from '../../shared/catalog';
import type { EstateSale, SaleRsvpRecord, SaleStatus } from '../../shared/types';

interface EstateSalesSectionProps {
  sales: EstateSale[];
  onRsvpSuccess: (updatedSale: EstateSale, rsvp: SaleRsvpRecord) => void;
}

const STATUS_TABS: Array<{ id: 'all' | SaleStatus; label: string }> = [
  { id: 'all', label: 'All Estates' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'preview', label: 'Private Preview' },
  { id: 'past', label: 'Archive' },
];

export function EstateSalesSection({ sales, onRsvpSuccess }: EstateSalesSectionProps) {
  const [activeTab, setActiveTab] = useState<'all' | SaleStatus>('all');
  const [selectedSale, setSelectedSale] = useState<EstateSale | null>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [timeWindow, setTimeWindow] = useState('Day 1 · 9:00 AM Opening');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedRsvp, setConfirmedRsvp] = useState<SaleRsvpRecord | null>(null);

  const visibleSales = filterEstateSales(sales, activeTab);

  async function handleRsvpSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedSale) return;
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch(`/api/sales/${selectedSale.id}/rsvp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, email, timeWindow }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not register your entry pass.');
        return;
      }
      setConfirmedRsvp(data.rsvp);
      setSelectedSale(data.sale);
      onRsvpSuccess(data.sale, data.rsvp);
      setFullName('');
      setEmail('');
    } catch {
      setErrorMsg('Network error while confirming your pass. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  function openSaleModal(sale: EstateSale) {
    setSelectedSale(sale);
    setErrorMsg(null);
    setConfirmedRsvp(null);
  }

  return (
    <section
      id="estate-sales"
      className="relative py-24 md:py-32 bg-[#0F1914] text-[#FAF6EE] overflow-hidden"
    >
      <img
        src="/assets/photos/lux_timber_suite.jpg"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-26 pointer-events-none"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(15, 25, 20, 0.92) 0%, rgba(15, 25, 20, 0.74) 48%, rgba(15, 25, 20, 0.95) 100%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-[660px]">
            <h2
              className="font-display text-[42px] sm:text-[58px] lg:text-[66px] font-medium leading-[0.98] tracking-[-0.02em] text-[#FAF6EE]"
              style={{ textWrap: 'balance' }}
            >
              Curated Estate Sales in Springfield
            </h2>
            <p className="mt-4 text-[16px] text-[#C4CEC6]">
              Thoughtfully staged room by room across Springfield estates — reserve an early entry pass below.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter estate sales by status"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-[12px] bg-[#16241D]/95 p-1.5 self-start lg:self-auto"
          >
            {STATUS_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 text-[13px] font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                    active
                      ? 'bg-[#DFC082] text-[#0F1914]'
                      : 'text-[#C4CEC6] hover:text-[#FAF6EE] hover:bg-[#22352B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-14 space-y-16 lg:space-y-24">
          {visibleSales.map((sale, index) => {
            const mediaRight = index % 2 === 1;
            return (
              <article
                key={sale.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                <div className={`lg:col-span-7 ${mediaRight ? 'lg:order-2' : 'lg:order-1'}`}>
                  <button
                    type="button"
                    onClick={() => openSaleModal(sale)}
                    aria-label={`Preview ${sale.title}`}
                    className="relative aspect-[16/10] rounded-[16px] bg-[#16241D] overflow-hidden shadow-[0_24px_56px_rgba(4,9,6,0.45)] cursor-pointer block w-full text-left"
                  >
                    <img
                      src={sale.imageUrl}
                      alt={sale.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                  </button>
                </div>

                <div
                  className={`lg:col-span-5 flex flex-col justify-between ${
                    mediaRight ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] font-medium text-[#DFC082] tabular-nums">
                      <span>{sale.statusLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#B8C4BA]">{sale.neighborhood}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#B8C4BA]">{sale.itemCount} Lots</span>
                    </div>

                    <h3 className="mt-3 font-display text-[32px] sm:text-[40px] font-medium text-[#FAF6EE] leading-[1.08]">
                      {sale.title}
                    </h3>

                    <div className="mt-6 rounded-[12px] bg-[#16241D]/92 p-5 space-y-2.5 text-[14px] text-[#D8E0D9] tabular-nums shadow-[0_14px_34px_rgba(4,9,6,0.22)]">
                      <p className="flex items-center gap-2.5">
                        <Calendar className="w-4 h-4 text-[#DFC082] shrink-0" />
                        <span>
                          {sale.dateRange} · {sale.hours}
                        </span>
                      </p>
                      <p className="flex items-center gap-2.5">
                        <MapPin className="w-4 h-4 text-[#DFC082] shrink-0" />
                        <span>{sale.city}</span>
                      </p>
                      <p className="flex items-center gap-2.5">
                        <Users className="w-4 h-4 text-[#DFC082] shrink-0" />
                        <span>{sale.rsvpCount} Pass Holders</span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => openSaleModal(sale)}
                      className="inline-flex items-center gap-3 px-6 py-3.5 text-[14px] font-semibold text-[#0F1914] bg-[#DFC082] hover:bg-[#EBCE92] rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer"
                    >
                      <span>
                        {sale.status === 'past' ? 'View Archive' : 'Preview & Reserve Pass'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Sale Preview & Entry Pass Modal */}
      {selectedSale && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sale-modal-title"
        >
          <div className="w-full max-w-[820px] rounded-[16px] bg-[#0F1914] text-[#FAF6EE] overflow-hidden my-auto shadow-2xl">
            <div className="flex items-center justify-between px-7 py-5 bg-[#16241D]">
              <div>
                <p className="text-[12.5px] font-medium text-[#DFC082]">
                  {selectedSale.statusLabel} · {selectedSale.neighborhood}, {selectedSale.city}
                </p>
                <h3
                  id="sale-modal-title"
                  className="font-display text-[28px] font-medium text-[#FAF6EE]"
                >
                  {selectedSale.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSale(null)}
                aria-label="Close estate sale preview"
                className="w-10 h-10 rounded-lg inline-flex items-center justify-center bg-[#21342B] text-[#FAF6EE] hover:bg-[#2A4236] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-7 max-h-[80vh] overflow-y-auto">
              <div className="md:col-span-6 space-y-5">
                <div className="aspect-[4/3] rounded-[12px] overflow-hidden bg-[#16241D]">
                  <img
                    src={selectedSale.imageUrl}
                    alt={selectedSale.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div>
                  <h4 className="text-[14px] font-semibold text-[#FAF6EE]">
                    Featured Estate Highlights
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-[13.5px] text-[#C4CEC6]">
                    {selectedSale.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#DFC082] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[12.5px] text-[#9AA89E] leading-relaxed">
                    {selectedSale.addressNote}
                  </p>
                </div>
              </div>

              <div className="md:col-span-6">
                {selectedSale.status === 'past' ? (
                  <div className="p-6 rounded-[14px] bg-[#16241D]">
                    <h4 className="font-display text-[26px] font-medium text-[#FAF6EE]">
                      Completed Estate Summary
                    </h4>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#C4CEC6]">
                      {selectedSale.summary}
                    </p>
                    <div className="mt-5 pt-4 text-[13.5px] space-y-2 tabular-nums text-[#C4CEC6]">
                      <p>
                        <span className="font-semibold text-[#FAF6EE]">Sale Dates:</span>{' '}
                        {selectedSale.dateRange}
                      </p>
                      <p>
                        <span className="font-semibold text-[#FAF6EE]">Total Cataloged Lots:</span>{' '}
                        {selectedSale.itemCount}
                      </p>
                      <p>
                        <span className="font-semibold text-[#FAF6EE]">Outcome:</span>{' '}
                        {selectedSale.hours}
                      </p>
                    </div>
                  </div>
                ) : confirmedRsvp ? (
                  <div className="p-6 rounded-[14px] bg-[#16241D]">
                    <p className="text-[13px] font-semibold text-[#DFC082]">Entry Pass Confirmed</p>
                    <h4 className="mt-1 font-display text-[30px] font-medium text-[#FAF6EE] tabular-nums">
                      {confirmedRsvp.passCode}
                    </h4>
                    <p className="mt-2 text-[14px] text-[#C4CEC6] leading-relaxed">
                      Thank you, {confirmedRsvp.fullName}. Your priority entry pass for{' '}
                      <strong className="text-white">{confirmedRsvp.timeWindow}</strong> is
                      reserved. We will send the Springfield street address to{' '}
                      <strong className="text-white">{confirmedRsvp.email}</strong> 24 hours before
                      opening.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={handleRsvpSubmit}
                    className="p-6 rounded-[14px] bg-[#16241D] space-y-5"
                  >
                    <div>
                      <h4 className="font-display text-[26px] font-medium text-[#FAF6EE]">
                        Reserve Early Entry Pass
                      </h4>
                      <p className="mt-1 text-[13px] text-[#B8C4BA] tabular-nums">
                        {selectedSale.dateRange} · {selectedSale.hours}
                      </p>
                    </div>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="p-3 rounded-lg text-[13px] text-[#F5B5B5] bg-[#3A1E1E]"
                      >
                        {errorMsg}
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="rsvp-name"
                        className="block text-[13px] font-medium text-[#E5EAE5] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="rsvp-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Clara Whitaker"
                        className="w-full px-4 py-3 rounded-lg text-[14px] text-[#FAF6EE] placeholder-[#7C8B81] bg-[#0F1914] focus:outline-none focus:ring-2 focus:ring-[#DFC082]/45"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="rsvp-email"
                        className="block text-[13px] font-medium text-[#E5EAE5] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="rsvp-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="clara@example.com"
                        className="w-full px-4 py-3 rounded-lg text-[14px] text-[#FAF6EE] placeholder-[#7C8B81] bg-[#0F1914] focus:outline-none focus:ring-2 focus:ring-[#DFC082]/45"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="rsvp-window"
                        className="block text-[13px] font-medium text-[#E5EAE5] mb-1.5"
                      >
                        Preferred Entry Window
                      </label>
                      <select
                        id="rsvp-window"
                        value={timeWindow}
                        onChange={(e) => setTimeWindow(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg text-[14px] text-[#FAF6EE] bg-[#0F1914] focus:outline-none focus:ring-2 focus:ring-[#DFC082]/45"
                      >
                        <option>Day 1 · 9:00 AM Opening</option>
                        <option>Day 1 · 1:00 PM Afternoon</option>
                        <option>Day 2 · Morning Preview</option>
                        <option>Day 3 · Final Reductions</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3.5 px-5 text-[14px] font-semibold text-[#0F1914] bg-[#DFC082] hover:bg-[#EBCE92] disabled:opacity-60 rounded-lg cursor-pointer transition-colors duration-150"
                    >
                      {submitting ? 'Confirming Pass...' : 'Confirm Entry Pass'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
