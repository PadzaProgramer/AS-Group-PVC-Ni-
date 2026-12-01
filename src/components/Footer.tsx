import React from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT, PRODUCTS, QuoteCategory } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onSelectProductForQuote: (categories: QuoteCategory[]) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectProductForQuote }) => {
  return (
    <footer
      id="kontakt"
      className="bg-[#0F2C59] text-slate-300 pt-16 pb-24 md:pb-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/15">
          {/* Column 1: Brand & Description */}
          <div className="md:col-span-5">
            <a
              href="#pocetna"
              aria-label="AS GROUP PVC Niš — povratak na vrh"
              className="inline-block"
            >
              <BrandLogo variant="dark" />
            </a>

            <p className="mt-5 max-w-md text-[14.5px] leading-[1.7] text-slate-300">
              AS GROUP PVC Niš — Izrada i ugradnja kvalitetne PVC stolarije,
              roletni i komarnika po meri. Pouzdan partner za vaš dom i poslovni
              prostor u Nišu i okolini.
            </p>
          </div>

          {/* Column 2: Proizvodi & Navigacija */}
          <div className="md:col-span-3">
            <h3 className="font-display text-[15px] font-bold text-white">
              Proizvodi
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectProductForQuote(product.quoteCategories)
                    }
                    className="text-left text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {product.title}
                  </button>
                </li>
              ))}
              <li className="pt-2 border-t border-white/10">
                <a
                  href="#nasi-radovi"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Naši radovi
                </a>
              </li>
              <li>
                <a
                  href="#kako-radimo"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Kako radimo
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Kontakt */}
          <div className="md:col-span-4">
            <h3 className="font-display text-[15px] font-bold text-white">
              Kontakt
            </h3>
            <ul className="mt-4 space-y-3.5 text-[14px]">
              <li className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-[12px] text-slate-400">
                    Telefon / Viber
                  </span>
                  <a
                    href={CONTACT.phoneHref}
                    className="font-semibold text-white hover:text-sky-300 transition-colors tabular-nums"
                  >
                    {CONTACT.phoneDisplay}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-[12px] text-slate-400">Email</span>
                  <a
                    href={CONTACT.emailHref}
                    className="text-white hover:text-sky-300 transition-colors"
                  >
                    {CONTACT.email}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-[12px] text-slate-400">
                    Područje rada
                  </span>
                  <span className="text-slate-200">{CONTACT.serviceArea}</span>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-[12px] text-slate-400">
                    Radno vreme
                  </span>
                  <span className="text-slate-200">{CONTACT.workingHours}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-slate-400">
          <p>© 2026 AS GROUP PVC Niš. Sva prava zadržana.</p>
          <p className="text-slate-400">
            Weiss Profil sistemi · AKPA roletne i komarnici
          </p>
        </div>
      </div>
    </footer>
  );
};
