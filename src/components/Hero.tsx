import React, { useState } from 'react';
import { 
  MapPin, 
  Store, 
  Sparkles, 
  CheckCircle2, 
  Flame, 
  ShieldCheck, 
  Leaf, 
  Heart,
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import { PRODUCT_FLAVORS, BRAND_INFO } from '../data/brandData';

interface HeroProps {
  onFindStore: () => void;
  onPartner: () => void;
  onSelectFlavor: (flavorId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onFindStore, onPartner, onSelectFlavor }) => {
  const [activeHeroFlavor, setActiveHeroFlavor] = useState(PRODUCT_FLAVORS[0]);

  return (
    <section className="relative overflow-hidden bg-[#FEF9F3] border-b border-[#F0E6D2] pt-8 sm:pt-12 pb-12 sm:pb-16">
      
      {/* Subtle Indian motif background decoration */}
      <div className="absolute inset-0 bg-makhana-dots opacity-40 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Brand Message & Direct FMCG Positioning in High Density Styling */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Tag & ₹20 Flag */}
            <div className="inline-flex items-center gap-2 bg-white border border-[#F0E6D2] px-3.5 py-1.5 rounded-full shadow-xs">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E63946] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E63946]"></span>
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#E63946]">
                India’s Everyday ₹20 Roasted Makhana
              </span>
              <span className="hidden sm:inline text-neutral-300">|</span>
              <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider text-[#5A5A5A]">
                0% Palm Oil
              </span>
            </div>

            {/* Main Headline (High Density Typography) */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#1D1D1D] leading-none tracking-tight">
                Sehat bhi,<br />
                <span className="text-[#E63946]">Swaad bhi.</span>
              </h1>
              <p className="text-base sm:text-lg font-bold text-[#457B9D] uppercase tracking-wider">
                (सेहत भी, स्वाद भी)
              </p>
            </div>

            {/* Clear, accessible value proposition */}
            <p className="text-base sm:text-lg text-[#5A5A5A] leading-relaxed max-w-2xl font-normal">
              Quality roasted Makhana shouldn’t be a luxury privilege. 
              <strong className="text-[#1D1D1D] font-bold"> ERA Snacks brings slow-roasted, protein-rich Fox Nuts to every neighbourhood Kirana at just ₹20.</strong>
            </p>

            {/* High Density Price & Bento Highlights Row */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-1">
              
              {/* Massive ₹20 Price Callout Card */}
              <div className="sm:col-span-6 bg-white rounded-3xl p-5 border border-[#F0E6D2] shadow-xs flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-[#5A5A5A] uppercase tracking-wider block">Available at just</span>
                  <span className="text-5xl sm:text-6xl font-black text-[#E63946] leading-none">₹20</span>
                  <span className="text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest block mt-1">MRP per pack (25g)</span>
                </div>
                <div className="bg-[#FFC300] p-3 rounded-2xl rotate-3 flex flex-col items-center shadow-xs text-center">
                  <span className="text-[9px] font-bold uppercase text-[#2D2D2D]">Everyday</span>
                  <span className="text-lg font-black italic uppercase text-[#1D1D1D] leading-none">Fresh</span>
                </div>
              </div>

              {/* 2 Quick Mint Bento Stats */}
              <div className="sm:col-span-6 grid grid-cols-2 gap-2.5">
                <div className="bg-[#F1FAEE] rounded-3xl p-4 border border-[#A8DADC] flex flex-col justify-between shadow-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#457B9D]">Pure Process</span>
                  <p className="font-black text-xl sm:text-2xl text-[#1D1D1D] leading-tight">100%<br /><span className="text-[#457B9D] text-sm">Roasted</span></p>
                  <p className="text-[10px] text-[#5A5A5A]">0% Palm oil or frying</p>
                </div>

                <div className="bg-[#F1FAEE] rounded-3xl p-4 border border-[#A8DADC] flex flex-col justify-between shadow-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#457B9D]">Nutrition</span>
                  <p className="font-black text-xl sm:text-2xl text-[#1D1D1D] leading-tight">High<br /><span className="text-[#457B9D] text-sm">Protein</span></p>
                  <p className="text-[10px] text-[#5A5A5A]">Grade-A Mithila nuts</p>
                </div>
              </div>

            </div>

            {/* Primary & Secondary Call to Actions (High Density Rounded Full Pills) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                onClick={onFindStore}
                className="flex items-center justify-center gap-2 bg-[#E63946] hover:bg-[#C12E39] text-white px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-xs transition-all cursor-pointer"
                id="hero-find-store-btn"
              >
                <MapPin className="w-4 h-4 text-white" />
                <span>Find a Store Near You</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={onPartner}
                className="flex items-center justify-center gap-2 bg-white hover:bg-[#F1FAEE] text-[#1D3557] border border-[#A8DADC] px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all cursor-pointer"
                id="hero-partner-btn"
              >
                <Store className="w-4 h-4 text-[#457B9D]" />
                <span>Become a Partner</span>
              </button>
            </div>

            {/* Micro-proof footer */}
            <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-[#5A5A5A] pt-1">
              <span className="flex items-center gap-1 text-emerald-700">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block"></div>
                100% Pure Vegetarian
              </span>
              <span>•</span>
              <span>At Local Kirana & General Stores</span>
            </div>

          </div>

          {/* Right Column: Product Showcase Visual Card in High Density Theme */}
          <div className="lg:col-span-5 relative">
            
            {/* The ₹20 Price Seal Stamp */}
            <div className="absolute -top-3 -right-2 sm:-top-4 sm:-right-3 z-20 bg-[#E63946] text-white rounded-2xl p-3 shadow-lg border-2 border-white transform rotate-6">
              <div className="text-center leading-none">
                <span className="block text-[9px] font-bold uppercase tracking-widest text-[#FFC300]">Pocket Pack</span>
                <span className="block font-black text-3xl my-0.5 text-white">₹20</span>
                <span className="block text-[9px] font-semibold text-white/90">25g Crunch</span>
              </div>
            </div>

            {/* Main Interactive Product Card */}
            <div className="bg-white rounded-3xl p-5 sm:p-7 border border-[#F0E6D2] shadow-sm relative overflow-hidden">
              
              {/* Product Card Top Badges */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-emerald-700 p-0.5 flex items-center justify-center rounded-xs" title="100% Vegetarian">
                    <div className="w-2.5 h-2.5 bg-emerald-700 rounded-full"></div>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Roasted Snack
                  </span>
                </div>

                <span className="text-[11px] font-bold uppercase tracking-wider text-[#5A5A5A]">
                  Net Wt. {activeHeroFlavor.packWeight}
                </span>
              </div>

              {/* Central Pack Representation */}
              <div className={`rounded-2xl p-6 bg-gradient-to-br ${activeHeroFlavor.bgGradient} border border-black/5 relative transition-all duration-300 text-center space-y-4`}>
                
                {/* Visual Makhana Bowl & Pouch Graphics */}
                <div className="relative mx-auto w-40 h-40 sm:w-48 sm:h-48 flex items-center justify-center">
                  
                  {/* Floating crunch puffs */}
                  <div className="absolute -top-1 -left-2 w-7 h-7 rounded-full bg-white shadow-xs border border-[#F0E6D2] flex items-center justify-center text-[9px] font-bold text-[#E63946] animate-bounce duration-1000">
                    Pop!
                  </div>
                  
                  <div className="absolute -bottom-1 -right-1 bg-[#1D3557] text-[#F1FAEE] text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-full shadow-xs">
                    0% Palm Oil
                  </div>

                  {/* FMCG Packet Visual Simulation */}
                  <div className="w-36 h-44 sm:w-38 sm:h-48 bg-white rounded-2xl shadow-md border-2 border-[#F0E6D2] p-3 flex flex-col justify-between relative overflow-hidden transform hover:scale-105 transition-transform">
                    {/* Top Seal */}
                    <div className="border-b border-dashed border-[#F0E6D2] pb-1 flex items-center justify-between">
                      <span className="text-[8px] font-black bg-[#E63946] text-white px-1.5 py-0.5 rounded">ERA</span>
                      <span className="text-[9px] font-black text-[#E63946]">₹20 MRP</span>
                    </div>

                    {/* Flavor Name on Pack */}
                    <div className="my-auto py-1 text-center">
                      <div className="w-9 h-9 mx-auto rounded-full bg-[#F1FAEE] flex items-center justify-center mb-1 shadow-inner border border-[#A8DADC]">
                        <Flame className="w-4 h-4 text-[#E63946]" />
                      </div>
                      <h4 className="font-display font-extrabold text-sm sm:text-base text-[#1D1D1D] leading-tight">
                        {activeHeroFlavor.name}
                      </h4>
                      <p className="text-[10px] text-[#5A5A5A] font-semibold">
                        {activeHeroFlavor.hindiName}
                      </p>
                    </div>

                    {/* Pack Bottom Callout */}
                    <div className="bg-[#FEF9F3] rounded p-1 border border-[#F0E6D2] text-center">
                      <span className="text-[8px] font-bold uppercase tracking-wider text-[#5A5A5A] block">
                        ROASTED MAKHANA
                      </span>
                    </div>
                  </div>
                </div>

                {/* Flavor Tagline */}
                <div>
                  <h3 className="font-display font-bold text-lg text-[#1D1D1D]">
                    {activeHeroFlavor.name}
                  </h3>
                  <p className="text-xs text-[#5A5A5A] mt-1 line-clamp-2">
                    {activeHeroFlavor.tagline}
                  </p>
                </div>

                {/* Micro Nutrition Strip */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-black/5 text-center">
                  <div className="bg-white rounded-xl py-1.5 px-1 border border-[#F0E6D2]">
                    <span className="block text-xs font-bold text-[#1D1D1D]">{activeHeroFlavor.nutrition.protein}</span>
                    <span className="block text-[9px] uppercase tracking-wider text-[#5A5A5A]">Protein</span>
                  </div>
                  <div className="bg-white rounded-xl py-1.5 px-1 border border-[#F0E6D2]">
                    <span className="block text-xs font-bold text-[#1D1D1D]">{activeHeroFlavor.nutrition.calories} kcal</span>
                    <span className="block text-[9px] uppercase tracking-wider text-[#5A5A5A]">Energy</span>
                  </div>
                  <div className="bg-white rounded-xl py-1.5 px-1 border border-[#F0E6D2]">
                    <span className="block text-xs font-bold text-[#1D1D1D]">{activeHeroFlavor.nutrition.calcium}</span>
                    <span className="block text-[9px] uppercase tracking-wider text-[#5A5A5A]">Calcium</span>
                  </div>
                </div>

              </div>

              {/* Flavour Selector Chips */}
              <div className="mt-4 pt-3 border-t border-[#F0E6D2]">
                <p className="text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-2">
                  Select to preview 4 Flavours:
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {PRODUCT_FLAVORS.map((flavor) => (
                    <button
                      key={flavor.id}
                      onClick={() => {
                        setActiveHeroFlavor(flavor);
                        onSelectFlavor(flavor.id);
                      }}
                      className={`text-left p-2 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center justify-between ${
                        activeHeroFlavor.id === flavor.id
                          ? 'bg-[#E63946] text-white border-[#E63946] shadow-xs'
                          : 'bg-[#FEF9F3] text-[#2D2D2D] border-[#F0E6D2] hover:bg-[#F1FAEE]'
                      }`}
                    >
                      <span className="truncate pr-1 text-[11px] uppercase tracking-tight">{flavor.name.split(' ')[0]}</span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded font-black ${
                        activeHeroFlavor.id === flavor.id ? 'bg-white/20 text-white' : 'bg-white text-[#E63946] border border-[#F0E6D2]'
                      }`}>
                        ₹20
                      </span>
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
