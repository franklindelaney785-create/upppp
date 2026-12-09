import React from 'react';
import { CLIENT_TESTIMONIALS } from '../../shared/catalog';

const VALUE_PRINCIPLES = [
  {
    name: 'Faith',
    detail: 'Guided by Proverbs 16:3 with prayerful stewardship and humility.',
  },
  {
    name: 'Integrity',
    detail: 'Transparent accounting, honest research, and punctual settlements.',
  },
  {
    name: 'Care',
    detail: 'Heirloom china, furnishings, and keepsakes handled with reverence.',
  },
];

export function AboutValuesSection() {
  return (
    <>
      <section
        id="about"
        className="py-24 md:py-32 bg-[#FBF8F2] text-[#141D18]"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <h2
            className="font-display text-[42px] sm:text-[58px] lg:text-[66px] font-medium leading-[0.98] tracking-[-0.02em] text-[#141D18]"
            style={{ textWrap: 'balance' }}
          >
            About Cessi Triplett
          </h2>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 flex flex-col">
              <div className="flex-1 min-h-[400px] lg:min-h-[540px] rounded-[16px] overflow-hidden bg-[#EFE7D7] shadow-[0_24px_56px_rgba(15,25,20,0.09)]">
                <img
                  src="/assets/photos/lux_white_linen_chair.jpg"
                  alt="Sunlit linen wingback armchair vignette in a serene Springfield residence"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between py-1">
              <div>
                <p className="text-[18px] leading-[1.78] text-[#36423B] max-w-[54ch]">
                  I&apos;m Cessi Triplett, and I&apos;m passionate about helping others. Whether
                  hosting an estate sale, finding unique treasures, or simplifying everyday details,
                  I provide thoughtful, reliable care — always with a Christ-centered approach.
                </p>

                <p className="mt-8 font-display italic text-[32px] sm:text-[38px] font-medium text-[#1F3A2B] leading-tight">
                  Let&apos;s simplify life — together.
                </p>
              </div>

              <div className="mt-12 grid grid-cols-1 gap-4">
                {VALUE_PRINCIPLES.map((val) => (
                  <div
                    key={val.name}
                    className="rounded-[14px] bg-[#FFFFFF] p-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline shadow-[0_12px_32px_rgba(15,25,20,0.05)]"
                  >
                    <h3 className="sm:col-span-4 font-display text-[26px] font-medium text-[#1F3A2B]">
                      {val.name}
                    </h3>
                    <p className="sm:col-span-8 text-[14.5px] leading-relaxed text-[#455049]">
                      {val.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Forest Atmospheric Testimonial Wall — Borderless Heritage Emerald Glass Cards */}
      <section
        id="testimonials"
        className="relative py-24 md:py-32 bg-[#0F1914] text-[#FAF6EE] overflow-hidden"
      >
        <img
          src="/assets/photos/showcase_living_modern.jpg"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-30 pointer-events-none"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(15, 25, 20, 0.92) 0%, rgba(15, 25, 20, 0.74) 50%, rgba(15, 25, 20, 0.95) 100%)',
          }}
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12">
          <h2
            className="font-display text-[42px] sm:text-[58px] lg:text-[66px] font-medium leading-[0.98] tracking-[-0.02em] text-[#FAF6EE]"
            style={{ textWrap: 'balance' }}
          >
            Words from Springfield Families
          </h2>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CLIENT_TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="rounded-[16px] bg-[#16241D]/92 backdrop-blur-md p-8 flex flex-col justify-between shadow-[0_20px_50px_rgba(4,9,6,0.38)]"
              >
                <div>
                  <p className="text-[13px] font-semibold text-[#DFC082]">
                    {item.serviceType} · {item.beforeOutcome}
                  </p>
                  <blockquote className="mt-5 font-display italic text-[22px] lg:text-[24px] leading-[1.45] text-[#FAF6EE]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-8 pt-4">
                  <p className="font-display text-[24px] font-medium text-[#FAF6EE]">
                    {item.author}
                  </p>
                  <p className="mt-0.5 text-[13px] text-[#A6B5AB]">{item.location}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
