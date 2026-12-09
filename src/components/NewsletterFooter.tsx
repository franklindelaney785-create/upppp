import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CessiLogoMark,
  FacebookIcon,
  InstagramIcon,
  PinterestIcon,
} from './ClassicIcons';

interface NewsletterFooterProps {
  onOpenConsultation: () => void;
}

export function NewsletterFooter({ onOpenConsultation }: NewsletterFooterProps) {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setStatusMessage(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Please enter a valid email address.');
        return;
      }
      setStatusMessage(data.message);
      setEmail('');
    } catch {
      setErrorMsg('Network error while subscribing. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <footer id="contact" className="bg-[#0B130F] text-[#FAF6EE]">
      {/* Full-Bleed Atmospheric Photographic Join Our List Band */}
      <div className="relative overflow-hidden">
        <img
          src="/assets/photos/showcase_flickr_dining.jpg"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-30 pointer-events-none"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(11, 19, 15, 0.88) 0%, rgba(11, 19, 15, 0.72) 50%, rgba(11, 19, 15, 0.94) 100%)',
          }}
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 py-24 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-6">
              <h2 className="font-display text-[42px] sm:text-[54px] font-medium leading-[1.02] text-[#FAF6EE]">
                Join Our List
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-[#C4CEC6] max-w-[44ch]">
                Get early updates on upcoming estate sales, curated acquisitions, and private preview passes across Springfield.
              </p>
            </div>

            <div className="lg:col-span-6">
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row rounded-[12px] bg-[#16241D]/94 p-2 gap-2 shadow-[0_14px_34px_rgba(4,9,6,0.34)]"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Your Email Address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email Address"
                  className="flex-1 px-4 py-3 text-[15px] text-[#FAF6EE] placeholder-[#8A988E] bg-transparent rounded-lg focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[14px] font-semibold text-[#0B130F] bg-[#DFC082] hover:bg-[#EBCE92] disabled:opacity-60 rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150"
                >
                  <span>{submitting ? 'Joining...' : 'Subscribe'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {errorMsg && (
                <p role="alert" className="mt-3 text-[13px] text-[#F5B5B5]">
                  {errorMsg}
                </p>
              )}
              {statusMessage && (
                <p role="status" className="mt-3 text-[13px] font-medium text-[#DFC082]">
                  {statusMessage}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Seamless Forest Footer */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex items-center gap-4">
          <CessiLogoMark className="w-9 h-9 shrink-0" />
          <div>
            <p className="font-display text-[22px] font-medium text-[#FAF6EE] leading-tight">
              Cessi Triplett Estate Sales &amp; Personal Concierge Services
            </p>
            <p className="mt-0.5 text-[13px] text-[#A6B5AB]">
              Springfield, Missouri · Serving with Faith &amp; Care
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-8">
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-6 text-[13.5px] font-medium text-[#C4CEC6]"
          >
            <a href="#showcase" className="hover:text-[#DFC082] transition-colors duration-150">
              Showcase
            </a>
            <a href="#estate-sales" className="hover:text-[#DFC082] transition-colors duration-150">
              Estate Sales
            </a>
            <a href="#online-store" className="hover:text-[#DFC082] transition-colors duration-150">
              Online Store
            </a>
            <a href="#concierge" className="hover:text-[#DFC082] transition-colors duration-150">
              Concierge
            </a>
            <a href="#about" className="hover:text-[#DFC082] transition-colors duration-150">
              About
            </a>
            <button
              type="button"
              onClick={onOpenConsultation}
              className="hover:text-[#DFC082] transition-colors duration-150 cursor-pointer"
            >
              Contact
            </button>
          </nav>

          {/* Standalone Social Icons — Zero Enclosing Frames */}
          <div className="flex items-center gap-5">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Cessi Triplett on Facebook"
              className="text-[#DFC082] hover:text-[#FAF6EE] transition-colors duration-150"
            >
              <FacebookIcon className="w-5 h-5" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Cessi Triplett on Instagram"
              className="text-[#DFC082] hover:text-[#FAF6EE] transition-colors duration-150"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Cessi Triplett on Pinterest"
              className="text-[#DFC082] hover:text-[#FAF6EE] transition-colors duration-150"
            >
              <PinterestIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
