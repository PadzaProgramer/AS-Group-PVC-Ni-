import React from 'react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { CONTACT, IMAGES, SIZES } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onScheduleMeasurement: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onScheduleMeasurement }) => {
  return (
    <section
      id="pocetna"
      className="relative overflow-hidden bg-[#0F2C59] text-white"
    >
      {/* Full-bleed architectural photography with measured directional navy scrim */}
      <div className="absolute inset-0">
        <SafeImage
          image={IMAGES.hero}
          sizes={SIZES.hero}
          alt="Moderna dnevna soba sa belim Weiss Profil PVC prozorima i balkonskim vratima u Nišu"
          loading="eager"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A1F40]/95 via-[#0F2C59]/85 to-[#0F2C59]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A1F40]/75 via-transparent to-[#0A1F40]/25"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-22 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          {/* Primary Hero Copy Column */}
          <div className="lg:col-span-8 max-w-2xl">
            <p className="mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] sm:text-[14px] font-medium tracking-[0.02em] text-sky-200">
              <span>Niš i okolina</span>
              <span aria-hidden="true" className="text-sky-400/70">
                •
              </span>
              <span>Besplatno merenje na terenu</span>
            </p>

            <h1 className="font-display text-[clamp(2.15rem,4.1vw,3.55rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white">
              PVC prozori, vrata, roletne i komarnici po meri u Nišu
            </h1>

            <p className="mt-6 max-w-xl text-[16px] sm:text-[17px] leading-[1.65] text-slate-200/95">
              Izrada i profesionalna ugradnja PVC prozora i vrata od proverenih
              Weiss Profil sistema, uz aluminijumske roletne i komarnike.
              Dolazimo na besplatno merenje u Nišu i okolini.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onScheduleMeasurement}
                className="inline-flex items-center justify-center gap-2.5 rounded-md bg-[#0088CC] px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-[#0072AC] active:scale-[0.99] transition-all duration-150 cursor-pointer whitespace-nowrap shadow-[0_8px_24px_-6px_rgba(0,136,204,0.5)]"
              >
                <span>Zakaži besplatno merenje</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={CONTACT.viberHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-md border border-white/30 bg-white/10 backdrop-blur-md px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-white/18 hover:border-white/50 transition-all duration-150 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-sky-300" aria-hidden="true" />
                <span>Pošalji dimenzije na Viber</span>
              </a>
            </div>
          </div>

          {/* Floating Architectural Material Certification Card */}
          <div className="lg:col-span-4 lg:justify-self-end w-full sm:max-w-sm">
            <div className="rounded-lg border border-white/20 bg-[#0A1F40]/80 backdrop-blur-md p-5 sm:p-6 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.45)]">
              <p className="text-[12px] font-medium tracking-[0.06em] text-sky-300">
                Sertifikovani sistemi ugradnje
              </p>

              <div className="mt-3.5 grid grid-cols-2 gap-4 border-y border-white/15 py-4">
                <div>
                  <p className="font-display text-[17px] font-bold tracking-tight text-white">
                    Weiss Profil
                  </p>
                  <p className="mt-0.5 text-[12px] text-slate-300">
                    Višekomorni PVC
                  </p>
                </div>
                <div className="border-l border-white/15 pl-4">
                  <p className="font-display text-[17px] font-bold tracking-tight text-white">
                    AKPA
                  </p>
                  <p className="mt-0.5 text-[12px] text-slate-300">
                    Roletne i komarnici
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 text-[13px] text-slate-200">
                <span className="inline-flex items-center gap-1.5 font-medium text-white">
                  <Check className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  100% po meri
                </span>
                <span className="text-slate-300 font-mono text-[12px] tabular-nums">
                  {CONTACT.phoneDisplay}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
