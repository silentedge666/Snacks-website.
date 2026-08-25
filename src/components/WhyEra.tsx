import React from 'react';
import { 
  Sparkles, 
  Coins, 
  Flame, 
  HeartHandshake, 
  Check, 
  ShieldCheck, 
  Leaf,
  Layers,
  Award
} from 'lucide-react';
import { BRAND_INFO } from '../data/brandData';

export const WhyEra: React.FC = () => {
  const iconMap: Record<string, React.ReactNode> = {
    Sparkles: <Sparkles className="w-5 h-5 text-[#E63946]" />,
    Coins: <Coins className="w-5 h-5 text-[#E63946]" />,
    Flame: <Flame className="w-5 h-5 text-[#E63946]" />,
    HeartHandshake: <HeartHandshake className="w-5 h-5 text-[#E63946]" />,
  };

  return (
    <section id="why-era" className="py-14 sm:py-18 bg-white border-b border-[#F0E6D2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-2.5">
          <div className="inline-flex items-center gap-2 bg-[#F1FAEE] text-[#457B9D] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-[#A8DADC]">
            <Award className="w-3.5 h-3.5 text-[#457B9D]" />
            Why Choose ERA Snacks?
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1D1D1D] tracking-tight">
            The Indian Super-Snack, <br className="hidden sm:inline" />
            <span className="text-[#E63946]">Finally Made for Everyone</span>
          </h2>
          
          <p className="text-base sm:text-lg text-[#5A5A5A] font-normal leading-relaxed">
            Makhana has been part of Indian culture for centuries. We took away the luxury markup, kept the pure crunch, and packed it for everyday life.
          </p>
        </div>

        {/* 4 Core Pillars Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {BRAND_INFO.pillars.map((pillar, idx) => (
            <div 
              key={pillar.id}
              className="bg-[#FEF9F3] rounded-3xl p-6 border border-[#F0E6D2] shadow-xs hover:border-[#E63946] transition-all flex flex-col justify-between relative group"
            >
              {/* Pillar Number & Badge */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-2xl bg-white border border-[#F0E6D2] flex items-center justify-center group-hover:scale-105 transition-transform shadow-xs">
                  {iconMap[pillar.icon]}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#457B9D] bg-[#F1FAEE] px-2.5 py-1 rounded-full border border-[#A8DADC]">
                  {pillar.badge}
                </span>
              </div>

              {/* Title & Hindi Tag */}
              <div className="space-y-1.5 mb-4">
                <h3 className="font-display font-bold text-lg text-[#1D1D1D] leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#E63946]">
                  {pillar.hindiTitle}
                </p>
                <p className="text-xs text-[#5A5A5A] leading-relaxed pt-1">
                  {pillar.description}
                </p>
              </div>

              {/* Feature highlight bullet */}
              <div className="pt-3 border-t border-[#F0E6D2] flex items-center gap-1.5 text-xs font-bold text-[#1D3557]">
                <Check className="w-3.5 h-3.5 text-[#E63946] shrink-0" />
                <span className="text-[11px] uppercase tracking-tight">{pillar.highlight}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Real Indian Snacking Context Strip in High Density Bento */}
        <div className="mt-10 bg-[#F1FAEE] rounded-3xl p-6 sm:p-8 border border-[#A8DADC] shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left divide-y md:divide-y-0 md:divide-x divide-[#A8DADC]/60">
            
            <div className="pt-4 md:pt-0 md:pr-6 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#457B9D]">
                01. Morning & Evening Chai
              </span>
              <h4 className="font-display font-bold text-base text-[#1D1D1D]">
                Crisp companion for Adrak Chai
              </h4>
              <p className="text-xs text-[#5A5A5A] leading-relaxed">
                Replaces oily deep-fried kachoris and biscuits with clean roasted crunch.
              </p>
            </div>

            <div className="pt-4 md:pt-0 md:px-6 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#457B9D]">
                02. College & School Tiffin
              </span>
              <h4 className="font-display font-bold text-base text-[#1D1D1D]">
                Fits in any pocket or backpack
              </h4>
              <p className="text-xs text-[#5A5A5A] leading-relaxed">
                Kids love Tangy Tomato, college students grab Desi Masala during canteen breaks.
              </p>
            </div>

            <div className="pt-4 md:pt-0 md:pl-6 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#457B9D]">
                03. Office & Travel Friendly
              </span>
              <h4 className="font-display font-bold text-base text-[#1D1D1D]">
                No greasy fingers, zero guilt
              </h4>
              <p className="text-xs text-[#5A5A5A] leading-relaxed">
                Clean snacking during long commutes in local trains, buses, and office desks.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
