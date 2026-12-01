import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  X,
} from 'lucide-react';
import { GALLERY_FILTERS, GALLERY_ITEMS, GalleryFilter, GalleryItem, QuoteCategory, SIZES } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface GallerySectionProps {
  onRequestSimilar: (category: QuoteCategory) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({
  onRequestSimilar,
}) => {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('Svi radovi');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'Svi radovi') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) =>
      item.categories.includes(activeFilter)
    );
  }, [activeFilter]);

  const selectedIndex = useMemo(() => {
    if (!selectedId) return -1;
    return filteredItems.findIndex((item) => item.id === selectedId);
  }, [filteredItems, selectedId]);

  const activeItem: GalleryItem | null =
    selectedIndex >= 0 ? filteredItems[selectedIndex] : null;

  useEffect(() => {
    if (!activeItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedId(null);
      } else if (event.key === 'ArrowRight') {
        const nextIndex = (selectedIndex + 1) % filteredItems.length;
        setSelectedId(filteredItems[nextIndex].id);
      } else if (event.key === 'ArrowLeft') {
        const prevIndex =
          (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
        setSelectedId(filteredItems[prevIndex].id);
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeItem, selectedIndex, filteredItems]);

  const handlePrev = () => {
    if (filteredItems.length === 0) return;
    const prevIndex =
      (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedId(filteredItems[prevIndex].id);
  };

  const handleNext = () => {
    if (filteredItems.length === 0) return;
    const nextIndex = (selectedIndex + 1) % filteredItems.length;
    setSelectedId(filteredItems[nextIndex].id);
  };

  return (
    <section
      id="nasi-radovi"
      className="bg-white py-16 sm:py-22 lg:py-26 border-b border-[#E2E8F0]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#0088CC]">
              Naši radovi
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.18] tracking-[-0.02em] text-[#0F2C59]">
              Realne ugradnje širom Niša i okoline
            </h2>
            <p className="mt-3.5 text-[16px] leading-[1.65] text-[#4A4E54]">
              Bez kataloških trikova — pogledajte primere naših radova direktno
              sa terena.
            </p>
          </div>

          {/* Interactive Category Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filtriraj radove po kategoriji"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#F4F6F8] p-1.5 border border-[#E2E8F0] self-start lg:self-auto"
          >
            {GALLERY_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilter(filter);
                    setSelectedId(null);
                  }}
                  className={`rounded-md px-3.5 py-2 text-[13.5px] font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#0F2C59] text-white shadow-xs'
                      : 'text-[#4A4E54] hover:text-[#0F2C59] hover:bg-white/70'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className="group text-left flex flex-col overflow-hidden rounded-lg border border-[#E2E8F0] bg-white transition-all duration-200 hover:border-[#0088CC]/50 hover:shadow-[0_12px_28px_-14px_rgba(15,44,89,0.18)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0088CC]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F6F8]">
                <SafeImage
                  image={item.image}
                  sizes={SIZES.card}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#0A1F40]/0 group-hover:bg-[#0A1F40]/20 transition-colors duration-200"
                />
                <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/92 text-[#0F2C59] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 shadow-sm">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-[12px] font-medium text-[#0088CC]">
                  {item.location}
                </p>
                <p className="mt-1.5 text-[14.5px] font-medium leading-[1.55] text-[#1E293B] group-hover:text-[#0F2C59] transition-colors">
                  {item.caption}
                </p>
                <p className="mt-3 pt-3 border-t border-[#E2E8F0] text-[12px] text-[#64748B]">
                  {item.material}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1F40]/85 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setSelectedId(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-lg bg-white border border-[#E2E8F0] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-[#E2E8F0] px-5 py-3.5 bg-white">
              <div className="flex items-center gap-2 text-[13px] font-medium text-[#4A4E54] min-w-0">
                <MapPin
                  className="h-4 w-4 shrink-0 text-[#0088CC]"
                  aria-hidden="true"
                />
                <span className="truncate">{activeItem.location}</span>
                <span aria-hidden="true" className="text-[#CBD5E1]">
                  ·
                </span>
                <span className="font-mono text-[12px] text-[#64748B] tabular-nums shrink-0">
                  {selectedIndex + 1} / {filteredItems.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Zatvori prikaz slike"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#4A4E54] hover:bg-[#F4F6F8] hover:text-[#0F2C59] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative bg-[#0A1F40] aspect-[4/3] sm:aspect-[16/10] w-full flex items-center justify-center overflow-hidden">
              <SafeImage
                image={activeItem.image}
                sizes={SIZES.lightbox}
                alt={activeItem.imageAlt}
                fallbackTitle={activeItem.title}
                loading="eager"
                className="h-full w-full object-contain bg-[#0A1F40]"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Prethodna fotografija"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-md bg-white/92 text-[#0F2C59] hover:bg-white shadow-md transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Sledeća fotografija"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-md bg-white/92 text-[#0F2C59] hover:bg-white shadow-md transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Caption & Action Footer */}
            <div className="p-5 sm:p-6 bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="min-w-0">
                <p className="font-display text-[17px] font-bold text-[#0F2C59]">
                  {activeItem.caption}
                </p>
                <p className="mt-1 text-[13px] text-[#64748B]">
                  {activeItem.material}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  const category = activeItem.quoteCategory;
                  setSelectedId(null);
                  onRequestSimilar(category);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0088CC] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#0072AC] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Zatraži sličnu ponudu</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
