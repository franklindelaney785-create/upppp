import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CONCIERGE_PILLARS, CONCIERGE_SERVICE_OPTIONS } from '../../shared/catalog';
import type { ConsultationRequest } from '../../shared/types';
import { WpClockIcon, WpKeyIcon, WpSuitcaseIcon, WpWreathHeartIcon } from './ClassicIcons';

const PILLAR_ICONS = {
  key: WpKeyIcon,
  clock: WpClockIcon,
  suitcase: WpSuitcaseIcon,
  wreath: WpWreathHeartIcon,
};

export function ConciergeSection() {
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'Full-Service Estate Sale Management',
    'Downsizing & Senior Move Coordination',
  ]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [neighborhood, setNeighborhood] = useState('Rountree / Central Springfield');
  const [timeline, setTimeline] = useState('Within 30 Days');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<ConsultationRequest | null>(null);

  function toggleService(service: string) {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          neighborhood,
          timeline,
          selectedServices,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not submit your consultation request.');
        return;
      }
      setSubmittedRecord(data.consultation);
      setFullName('');
      setEmail('');
      setPhone('');
      setNotes('');
    } catch {
      setErrorMsg('Network error while sending your request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="concierge"
      className="relative py-24 md:py-32 bg-[#0F1914] text-[#FAF6EE] overflow-hidden"
    >
      <img
        src="/assets/photos/room_lansdowne.jpg"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-28 pointer-events-none"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(15, 25, 20, 0.92) 0%, rgba(15, 25, 20, 0.74) 48%, rgba(15, 25, 20, 0.95) 100%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <h2
              className="font-display text-[42px] sm:text-[56px] lg:text-[62px] font-medium leading-[0.98] tracking-[-0.02em] text-[#FAF6EE]"
              style={{ textWrap: 'balance' }}
            >
              Personal Concierge &amp; Estate Planning
            </h2>
            <p className="mt-5 text-[16px] leading-relaxed text-[#C4CEC6] max-w-[38ch]">
              Complimentary in-home walkthroughs across Springfield and the Ozarks.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CONCIERGE_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              return (
                <div
                  key={pillar.id}
                  className="rounded-[16px] bg-[#16241D]/92 backdrop-blur-md p-7 lg:p-8 flex items-start gap-5 shadow-[0_18px_45px_rgba(4,9,6,0.34)]"
                >
                  <Icon className="w-12 h-12 text-[#DFC082] shrink-0" />
                  <div>
                    <h3 className="font-display text-[22px] font-medium leading-tight text-[#FAF6EE]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] font-medium text-[#A6B5AB]">
                      {pillar.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 relative min-h-[380px] lg:min-h-[540px] rounded-[16px] bg-[#16241D] overflow-hidden shadow-[0_24px_60px_rgba(4,9,6,0.48)]">
            <img
              src="/assets/photos/lux_silver_lamp_salon.jpg"
              alt="Calm luxury residence sitting room with hammered ceramic lamp and tailored slipcover sofa"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to top, rgba(15, 25, 20, 0.90) 0%, rgba(15, 25, 20, 0) 100%)',
              }}
            />
            <div className="absolute inset-x-0 bottom-0 px-7 py-5 text-[13.5px] font-medium text-[#DFC082]">
              Room-by-Room Stewardship · Senior Moves &amp; Whole-Home Prep
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            {submittedRecord ? (
              <div className="p-8 sm:p-10 rounded-[16px] bg-[#16241D]/94 backdrop-blur-md space-y-5 shadow-[0_24px_60px_rgba(4,9,6,0.38)]">
                <p className="text-[13px] font-semibold text-[#DFC082]">
                  Consultation Scheduled · Ref {submittedRecord.id}
                </p>
                <h3 className="font-display text-[36px] font-medium text-[#FAF6EE]">
                  Thank you, {submittedRecord.fullName}.
                </h3>
                <p className="text-[15.5px] leading-relaxed text-[#C4CEC6]">
                  Cessi Triplett has received your tailored concierge scope for{' '}
                  <strong className="text-[#FAF6EE]">{submittedRecord.neighborhood}</strong> (
                  {submittedRecord.timeline}). A copy of your plan has been sent to{' '}
                  <strong className="text-[#FAF6EE]">{submittedRecord.email}</strong>.
                </p>
                <div className="rounded-[12px] bg-[#0F1914]/85 p-5">
                  <p className="text-[13px] font-semibold text-[#FAF6EE] mb-3">
                    Selected Focus Areas:
                  </p>
                  <ul className="space-y-2 text-[14px] text-[#C4CEC6]">
                    {submittedRecord.selectedServices.map((srv) => (
                      <li key={srv} className="flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-[#DFC082] shrink-0" />
                        <span>{srv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="mt-2 px-7 py-3.5 text-[14px] font-semibold text-[#0F1914] bg-[#DFC082] hover:bg-[#EBCE92] rounded-lg cursor-pointer transition-colors duration-150"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-7 sm:p-10 rounded-[16px] bg-[#16241D]/94 backdrop-blur-md space-y-7 shadow-[0_24px_60px_rgba(4,9,6,0.38)]"
              >
                <div>
                  <h3 className="font-display text-[32px] sm:text-[38px] font-medium text-[#FAF6EE] leading-tight">
                    Request a Private Walkthrough
                  </h3>
                  <p className="mt-1.5 text-[14.5px] text-[#A6B5AB]">
                    Select your scope of service and preferred window below.
                  </p>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg text-[13px] text-[#F5B5B5] bg-[#3A1E1E]"
                  >
                    {errorMsg}
                  </div>
                )}

                <div>
                  <span className="block text-[13px] font-medium text-[#E5EAE5] mb-3">
                    How Can We Serve Your Home?
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {CONCIERGE_SERVICE_OPTIONS.map((service) => {
                      const active = selectedServices.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleService(service)}
                          className={`flex items-start gap-2.5 p-3.5 rounded-lg text-left text-[13px] cursor-pointer transition-colors duration-150 ${
                            active
                              ? 'bg-[#274233] text-[#FAF6EE] font-medium'
                              : 'bg-[#0F1914]/80 text-[#C4CEC6] hover:bg-[#1E3127] hover:text-[#FAF6EE]'
                          }`}
                        >
                          <span
                            className={`mt-0.5 w-4 h-4 rounded-sm inline-flex items-center justify-center shrink-0 ${
                              active
                                ? 'bg-[#DFC082] text-[#0F1914]'
                                : 'bg-[#1F3328] text-transparent'
                            }`}
                          >
                            {active && <Check className="w-3 h-3" />}
                          </span>
                          <span>{service}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="cons-name"
                      className="block text-[12.5px] font-medium text-[#D8E0D9] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="cons-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Margaret Vance"
                      className="w-full px-4 py-3 rounded-lg text-[14.5px] text-[#FAF6EE] placeholder-[#7C8B81] bg-[#0F1914] focus:outline-none focus:ring-2 focus:ring-[#DFC082]/45"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cons-email"
                      className="block text-[12.5px] font-medium text-[#D8E0D9] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="cons-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="margaret@example.com"
                      className="w-full px-4 py-3 rounded-lg text-[14.5px] text-[#FAF6EE] placeholder-[#7C8B81] bg-[#0F1914] focus:outline-none focus:ring-2 focus:ring-[#DFC082]/45"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="cons-phone"
                      className="block text-[12.5px] font-medium text-[#D8E0D9] mb-1.5"
                    >
                      Phone (Optional)
                    </label>
                    <input
                      id="cons-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(417) 555-0192"
                      className="w-full px-4 py-3 rounded-lg text-[14.5px] text-[#FAF6EE] placeholder-[#7C8B81] bg-[#0F1914] focus:outline-none focus:ring-2 focus:ring-[#DFC082]/45"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cons-area"
                      className="block text-[12.5px] font-medium text-[#D8E0D9] mb-1.5"
                    >
                      Neighborhood / City
                    </label>
                    <select
                      id="cons-area"
                      value={neighborhood}
                      onChange={(e) => setNeighborhood(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg text-[14.5px] text-[#FAF6EE] bg-[#0F1914] focus:outline-none focus:ring-2 focus:ring-[#DFC082]/45"
                    >
                      <option>Rountree / Central Springfield</option>
                      <option>Highland Springs / Southeast</option>
                      <option>Southern Hills / Phelps Grove</option>
                      <option>Ozark / Nixa / Republic</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="cons-timeline"
                      className="block text-[12.5px] font-medium text-[#D8E0D9] mb-1.5"
                    >
                      Target Timeline
                    </label>
                    <select
                      id="cons-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg text-[14.5px] text-[#FAF6EE] bg-[#0F1914] focus:outline-none focus:ring-2 focus:ring-[#DFC082]/45"
                    >
                      <option>Immediate (1–2 Weeks)</option>
                      <option>Within 30 Days</option>
                      <option>1–3 Months</option>
                      <option>Exploring Future Options</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cons-notes"
                    className="block text-[12.5px] font-medium text-[#D8E0D9] mb-1.5"
                  >
                    Tell Us About Your Home or Transition
                  </label>
                  <textarea
                    id="cons-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Approximate home size, special heirlooms, or questions for Cessi..."
                    className="w-full px-4 py-3 rounded-lg text-[14.5px] text-[#FAF6EE] placeholder-[#7C8B81] bg-[#0F1914] focus:outline-none focus:ring-2 focus:ring-[#DFC082]/45"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-3 py-4 px-6 text-[14px] font-semibold text-[#0F1914] bg-[#DFC082] hover:bg-[#EBCE92] disabled:opacity-60 rounded-lg cursor-pointer transition-colors duration-150"
                >
                  <span>
                    {submitting ? 'Sending Consultation Request...' : 'Schedule My Consultation'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
