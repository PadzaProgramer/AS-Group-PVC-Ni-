import React from 'react';
import { Layers, Ruler, ShieldCheck, Wrench } from 'lucide-react';
import { TRUST_PILLARS } from '../data/siteData';

const ICONS = {
  weiss: Layers,
  akpa: ShieldCheck,
  measurement: Ruler,
  installation: Wrench,
} as const;

export const TrustBar: React.FC = () => {
  return (
    <section
      aria-label="Ključne prednosti"
      className="bg-white border-b border-[#E2E8F0]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-px sm:bg-[#E2E8F0]">
          {TRUST_PILLARS.map((item) => {
            const Icon = ICONS[item.id as keyof typeof ICONS];
            return (
              <div
                key={item.id}
                className="bg-white py-6 sm:px-6 lg:py-8 first:sm:pl-0 last:lg:pr-0 flex items-start gap-4"
              >
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#F4F6F8] text-[#0088CC] border border-[#E2E8F0]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-[15px] font-bold text-[#0F2C59] leading-snug">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#4A4E54]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
