import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, QuoteCategory, SIZES } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface ProductsSectionProps {
  onSelectProductForQuote: (categories: QuoteCategory[]) => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  onSelectProductForQuote,
}) => {
  return (
    <section
      id="proizvodi"
      className="bg-[#F4F6F8] py-16 sm:py-22 lg:py-26 border-b border-[#E2E8F0]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold tracking-[0.04em] text-[#0088CC]">
            Proizvodni program
          </p>
          <h2 className="mt-2.5 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.18] tracking-[-0.02em] text-[#0F2C59]">
            Stolarija prilagođena vašem prostoru
          </h2>
          <p className="mt-4 text-[16px] leading-[1.65] text-[#4A4E54]">
            Bilo da renovirate stan, opremate kuću ili zatvarate pomoćni
            objekat, svaki element izrađujemo tačno po vašim merama.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PRODUCTS.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#E2E8F0] bg-white transition-all duration-200 hover:border-[#0088CC]/50 hover:shadow-[0_12px_32px_-16px_rgba(15,44,89,0.16)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F2C59]/5">
                <SafeImage
                  image={product.image}
                  sizes={SIZES.card}
                  alt={product.imageAlt}
                  fallbackTitle={product.title}
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                {/* Clean unboxed technical specifications metadata */}
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] font-medium text-[#0088CC]">
                  {product.specs.map((spec, index) => (
                    <React.Fragment key={spec}>
                      {index > 0 && (
                        <span
                          aria-hidden="true"
                          className="text-[#94A3B8]"
                        >
                          ·
                        </span>
                      )}
                      <span>{spec}</span>
                    </React.Fragment>
                  ))}
                </p>

                <h3 className="mt-2.5 font-display text-[21px] sm:text-[22px] font-bold leading-snug text-[#0F2C59]">
                  {product.title}
                </h3>

                <p className="mt-3 flex-1 text-[15px] leading-[1.65] text-[#4A4E54]">
                  {product.description}
                </p>

                <div className="mt-6 pt-5 border-t border-[#E2E8F0]">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectProductForQuote(product.quoteCategories)
                    }
                    className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#0F2C59] group-hover:text-[#0088CC] transition-colors duration-150 cursor-pointer py-1 whitespace-nowrap"
                  >
                    <span>{product.ctaLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 text-[#0088CC] transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
