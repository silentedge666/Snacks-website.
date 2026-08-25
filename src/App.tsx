import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhyEra } from './components/WhyEra';
import { TwentyRupeeStory } from './components/TwentyRupeeStory';
import { ProductsShowcase } from './components/ProductsShowcase';
import { StoreLocator } from './components/StoreLocator';
import { PartnerSection } from './components/PartnerSection';
import { InstitutionalEvents } from './components/InstitutionalEvents';
import { AboutFounder } from './components/AboutFounder';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { StoreSuggestModal } from './components/StoreSuggestModal';

export default function App() {
  const [isStoreSuggestOpen, setIsStoreSuggestOpen] = useState(false);
  const [activeFlavorFilter, setActiveFlavorFilter] = useState<string>('All Flavours');

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFindStore = () => {
    handleNavigate('store-locator');
  };

  const handlePartner = () => {
    handleNavigate('retailers');
  };

  const handleFindFlavorNearYou = (flavorName: string) => {
    setActiveFlavorFilter(flavorName);
    handleNavigate('store-locator');
  };

  return (
    <div className="min-h-screen bg-[#FEF9F3] text-[#1D1D1D] flex flex-col font-sans selection:bg-[#E63946]/20 selection:text-[#E63946]">
      
      {/* Sticky Header & Navbar */}
      <Navbar
        onNavigate={handleNavigate}
        onOpenStoreSuggest={() => setIsStoreSuggestOpen(true)}
      />

      {/* Main Page Sections */}
      <main className="flex-grow">
        
        {/* 1. Hero Section */}
        <Hero
          onFindStore={handleFindStore}
          onPartner={handlePartner}
          onSelectFlavor={(id) => {
            // Optional preview sync
          }}
        />

        {/* 2. Why ERA (4 Simple Benefits) */}
        <WhyEra />

        {/* 3. The ₹20 Story */}
        <TwentyRupeeStory onFindStore={handleFindStore} />

        {/* 4. Products Showcase (4 Flavours - No E-commerce) */}
        <ProductsShowcase
          onFindFlavorNearYou={handleFindFlavorNearYou}
        />

        {/* 5. Where to Buy (Store Locator) */}
        <StoreLocator
          selectedFlavorFilter={activeFlavorFilter}
          onOpenStoreSuggest={() => setIsStoreSuggestOpen(true)}
        />

        {/* 6. For Retailers & Distributors */}
        <PartnerSection />

        {/* 7. Colleges & Institutional Events */}
        <InstitutionalEvents />

        {/* 8. About ERA & Managing Director Mr. Hirachand Kanunga */}
        <AboutFounder />

        {/* 9. FAQ Section */}
        <FaqSection
          onNavigateToContact={() => handleNavigate('contact')}
        />

        {/* 10. Contact Section */}
        <ContactSection />

      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Suggest Local Kirana Store Modal */}
      <StoreSuggestModal
        isOpen={isStoreSuggestOpen}
        onClose={() => setIsStoreSuggestOpen(false)}
      />

    </div>
  );
}
