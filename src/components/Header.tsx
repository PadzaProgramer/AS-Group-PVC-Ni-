import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { CONTACT, NAV_LINKS } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  onOpenQuote: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenQuote }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const handleQuoteClick = () => {
    setMobileOpen(false);
    onOpenQuote();
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b transition-shadow duration-200 ${
        scrolled
          ? 'border-[#E2E8F0] shadow-[0_4px_20px_-8px_rgba(15,44,89,0.12)]'
          : 'border-[#E2E8F0]/80'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 md:h-20 items-center justify-between gap-6 lg:gap-8">
          <a
            href="#pocetna"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0088CC] rounded-sm shrink-0"
            aria-label="AS GROUP PVC Niš — Početna stranica"
          >
            <BrandLogo variant="light" compact />
          </a>

          <nav
            aria-label="Glavna navigacija"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 text-[14px] font-medium text-[#4A4E54] hover:text-[#0F2C59] transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#0088CC] after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-5 shrink-0">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0F2C59] hover:text-[#0088CC] transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#0088CC]" aria-hidden="true" />
              <span>{CONTACT.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={handleQuoteClick}
              className="inline-flex items-center justify-center rounded-md bg-[#0088CC] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#0072AC] active:scale-[0.99] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 shadow-[0_1px_2px_rgba(15,44,89,0.12)]"
            >
              Besplatna ponuda
            </button>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <a
              href={CONTACT.phoneHref}
              aria-label={`Pozovite ${CONTACT.phoneDisplay}`}
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-semibold text-[#0F2C59] hover:bg-[#F4F6F8] transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-[#0088CC]" aria-hidden="true" />
              <span>{CONTACT.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Zatvori meni' : 'Otvori meni'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E2E8F0] text-[#0F2C59] hover:bg-[#F4F6F8] transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Smooth Mobile Slide-Down Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`lg:hidden overflow-hidden border-t border-[#E2E8F0] bg-white transition-all duration-200 ease-out ${
          mobileOpen
            ? 'max-h-[420px] opacity-100'
            : 'max-h-0 opacity-0 pointer-events-none border-t-0'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="flex items-center justify-between rounded-md px-3 py-3 text-[15px] font-medium text-[#1E293B] hover:bg-[#F4F6F8] hover:text-[#0F2C59] transition-colors"
            >
              <span>{link.label}</span>
            </a>
          ))}

          <div className="pt-3 mt-2 border-t border-[#E2E8F0] flex flex-col gap-2.5">
            <button
              type="button"
              onClick={handleQuoteClick}
              className="w-full rounded-md bg-[#0088CC] px-4 py-3 text-center text-[15px] font-semibold text-white hover:bg-[#0072AC] transition-colors cursor-pointer"
            >
              Besplatna ponuda
            </button>
            <a
              href={CONTACT.phoneHref}
              className="w-full inline-flex items-center justify-center gap-2 rounded-md border border-[#E2E8F0] bg-[#F4F6F8] px-4 py-2.5 text-[14px] font-semibold text-[#0F2C59] tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#0088CC]" aria-hidden="true" />
              <span>Pozovi: {CONTACT.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
