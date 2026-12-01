import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { CONTACT } from '../data/siteData';

export const MobileActionBar: React.FC = () => {
  return (
    <div
      role="region"
      aria-label="Brzi kontakt"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#E2E8F0] bg-white/95 backdrop-blur-md shadow-[0_-6px_24px_-10px_rgba(15,44,89,0.2)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-2 h-14 divide-x divide-[#E2E8F0]">
        <a
          href={CONTACT.phoneHref}
          className="flex items-center justify-center gap-2 bg-white text-[#0F2C59] active:bg-[#F4F6F8] text-[14px] font-semibold transition-colors whitespace-nowrap"
        >
          <Phone className="h-4 w-4 text-[#0088CC]" aria-hidden="true" />
          <span>Pozovi odmah</span>
        </a>

        <a
          href={CONTACT.viberHref}
          className="flex items-center justify-center gap-2 bg-[#0088CC] text-white active:bg-[#0072AC] text-[14px] font-semibold transition-colors whitespace-nowrap"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Viber poruka</span>
        </a>
      </div>
    </div>
  );
};
