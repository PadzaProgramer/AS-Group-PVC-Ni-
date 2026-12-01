import React from 'react';
import { CalendarCheck, Shield, ThermometerSnowflake, VolumeX } from 'lucide-react';
import { WHY_US_ITEMS } from '../data/siteData';

const WHY_ICONS = {
  racuni: ThermometerSnowflake,
  tisina: VolumeX,
  materijali: Shield,
  rokovi: CalendarCheck,
} as const;

export const WhyChooseUs: React.FC = () => {
  return (
    <section
      id="zasto-mi"
      className="bg-white py-16 sm:py-22 lg:py-26 border-b border-[#E2E8F0]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#0088CC]">
              Zašto AS GROUP PVC Niš?
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.18] tracking-[-0.02em] text-[#0F2C59]">
              Kvalitet koji se oseća već prve zime
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15.5px] leading-[1.65] text-[#4A4E54]">
              Stolarija je investicija za narednih 20 i više godina. Zato svaki
              prozor i svaka vrata sklapamo od originalnih komponenti bez
              kompromisa u ojačanju, zaptivanju i završnoj montaži.
            </p>
          </div>
        </div>

        {/* 2-Column Architectural Bento Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6">
          {WHY_US_ITEMS.map((item, idx) => {
            const Icon = WHY_ICONS[item.id as keyof typeof WHY_ICONS];
            const isPrimary = idx === 0;
            const spanClass =
              idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5';

            return (
              <div
                key={item.id}
                className={`${spanClass} flex flex-col justify-between rounded-lg p-6 sm:p-8 border transition-colors duration-200 ${
                  isPrimary
                    ? 'bg-[#0F2C59] border-[#0F2C59] text-white'
                    : 'bg-[#F4F6F8] border-[#E2E8F0] text-[#1E293B] hover:border-[#CBD5E1]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`text-[13px] font-semibold ${
                        isPrimary ? 'text-sky-300' : 'text-[#0088CC]'
                      }`}
                    >
                      {item.tag}
                    </span>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-md ${
                        isPrimary
                          ? 'bg-white/10 text-sky-300'
                          : 'bg-white border border-[#E2E8F0] text-[#0F2C59]'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <h3
                    className={`mt-5 font-display text-[20px] sm:text-[22px] font-bold leading-snug ${
                      isPrimary ? 'text-white' : 'text-[#0F2C59]'
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`mt-3 text-[15px] leading-[1.65] ${
                      isPrimary ? 'text-slate-200' : 'text-[#4A4E54]'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                <div
                  className={`mt-7 pt-5 border-t flex flex-wrap items-baseline justify-between gap-2 ${
                    isPrimary ? 'border-white/15' : 'border-[#E2E8F0]'
                  }`}
                >
                  <span
                    className={`font-mono text-[14px] font-semibold tabular-nums ${
                      isPrimary ? 'text-white' : 'text-[#0F2C59]'
                    }`}
                  >
                    {item.metric}
                  </span>
                  <span
                    className={`text-[12.5px] ${
                      isPrimary ? 'text-slate-300' : 'text-[#64748B]'
                    }`}
                  >
                    {item.metricLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
