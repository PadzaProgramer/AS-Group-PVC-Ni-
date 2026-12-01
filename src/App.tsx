import { useCallback, useState } from 'react';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MobileActionBar } from './components/MobileActionBar';
import { ProcessSection } from './components/ProcessSection';
import { ProductsSection } from './components/ProductsSection';
import { QuoteFormSection } from './components/QuoteFormSection';
import { TrustBar } from './components/TrustBar';
import { WhyChooseUs } from './components/WhyChooseUs';
import { QuoteCategory } from './data/siteData';

export default function App() {
  const [selectedCategories, setSelectedCategories] = useState<QuoteCategory[]>(
    ['PVC prozori']
  );
  const [selectionSignal, setSelectionSignal] = useState(0);

  const scrollToQuoteForm = useCallback(() => {
    const target = document.getElementById('ponuda');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectProductForQuote = useCallback(
    (categories: QuoteCategory[]) => {
      setSelectedCategories(categories);
      setSelectionSignal((prev) => prev + 1);
      scrollToQuoteForm();
    },
    [scrollToQuoteForm]
  );

  const handleToggleCategory = useCallback((category: QuoteCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E293B]">
      <Header onOpenQuote={scrollToQuoteForm} />

      <main className="flex-1">
        <Hero onScheduleMeasurement={scrollToQuoteForm} />
        <TrustBar />
        <ProductsSection
          onSelectProductForQuote={handleSelectProductForQuote}
        />
        <WhyChooseUs />
        <ProcessSection />
        <GallerySection
          onRequestSimilar={(category) =>
            handleSelectProductForQuote([category])
          }
        />
        <QuoteFormSection
          selectedCategories={selectedCategories}
          onToggleCategory={handleToggleCategory}
          onResetCategories={setSelectedCategories}
          selectionSignal={selectionSignal}
        />
      </main>

      <Footer onSelectProductForQuote={handleSelectProductForQuote} />
      <MobileActionBar />
    </div>
  );
}
