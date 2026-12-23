import { useCallback, useState } from 'react';
import { CustomerFeedbackSection } from './components/CustomerFeedbackSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PriceCalculator } from './components/PriceCalculator';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ALL_ADDONS, type PropertySize, type PropertyType } from './data/jalsaData';

export default function App() {
  const [propertySize, setPropertySize] = useState<PropertySize | null>(null);
  const [propertyType, setPropertyType] = useState<PropertyType | null>(null);
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);

  const handleToggleAddOn = useCallback((id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const selectedAddOns = ALL_ADDONS.filter((item) =>
    selectedAddOnIds.includes(item.id)
  );

  const scrollToPricing = useCallback(() => {
    const el = document.getElementById('pricing');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#0A1D37] overflow-x-clip">
      <Header onBookClick={scrollToPricing} />

      <main>
        <HeroSection
          onBookClick={scrollToPricing}
          onQuoteClick={scrollToPricing}
        />

        <ServicesSection onCalculateClick={scrollToPricing} />

        <PriceCalculator
          propertySize={propertySize}
          propertyType={propertyType}
          selectedAddOnIds={selectedAddOnIds}
          onChangeSize={setPropertySize}
          onChangeType={setPropertyType}
          onToggleAddOn={handleToggleAddOn}
        />

        <GallerySection />

        <WhyChooseUsSection />

        <CustomerFeedbackSection />

        <ReviewsSection />

        <FaqSection />

        <FinalCtaSection
          propertySize={propertySize}
          propertyType={propertyType}
          selectedAddOns={selectedAddOns}
          onBookClick={scrollToPricing}
        />
      </main>

      <Footer />

      <FloatingWhatsApp
        propertySize={propertySize}
        propertyType={propertyType}
      />
    </div>
  );
}
