import React from 'react';
import { PROCESS_STEPS } from '../data/siteData';

export const ProcessSection: React.FC = () => {
  return (
    <section
      id="kako-radimo"
      className="bg-[#F4F6F8] py-16 sm:py-22 lg:py-26 border-b border-[#E2E8F0]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold tracking-[0.04em] text-[#0088CC]">
            Kako radimo
          </p>
          <h2 className="mt-2.5 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.18] tracking-[-0.02em] text-[#0F2C59]">
            Od prvog poziva do novih prozora u 4 jednostavna koraka
          </h2>
        </div>

        {/* Numbered Horizontal Stepper (Vertical Timeline on Mobile) */}
        <div className="mt-12 relative">
          {/* Connecting hairline on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-8 right-8 h-[1px] bg-[#CBD5E1]"
          />

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {PROCESS_STEPS.map((step) => (
              <li
                key={step.number}
                className="relative flex flex-col rounded-lg border border-[#E2E8F0] bg-white p-6 sm:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-[#0F2C59] font-mono text-[15px] font-semibold text-white tabular-nums">
                    {step.number}
                  </span>
                  <span className="text-[12px] font-medium text-[#64748B]">
                    Korak {Number(step.number)} od 4
                  </span>
                </div>

                <h3 className="mt-6 font-display text-[18px] font-bold leading-snug text-[#0F2C59]">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#4A4E54]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
