import React from 'react';
import { 
  UserCheck, 
  Quote, 
  Check, 
  MapPin, 
  ShieldCheck, 
  Sparkles, 
  Award,
  Factory
} from 'lucide-react';
import { BRAND_INFO } from '../data/brandData';

export const AboutFounder: React.FC = () => {
  return (
    <section id="about" className="py-14 sm:py-18 bg-white border-b border-[#F0E6D2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-2.5">
          <div className="inline-flex items-center gap-2 bg-[#F1FAEE] text-[#457B9D] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-[#A8DADC]">
            <Award className="w-3.5 h-3.5 text-[#E63946]" />
            Our Roots & Vision
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1D1D1D] tracking-tight">
            The Story Behind <span className="text-[#E63946]">ERA Snacks</span>
          </h2>
          
          <p className="text-base sm:text-lg text-[#5A5A5A]">
            A simple Indian business belief: Real health food should never be priced as a luxury privilege.
          </p>
        </div>

        {/* Founder & Brand Narrative Bento Card */}
        <div className="bg-white rounded-3xl border border-[#F0E6D2] shadow-xs overflow-hidden mb-8 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left: Founder Profile & Vision Statement */}
            <div className="lg:col-span-5 bg-[#FEF9F3] p-7 sm:p-9 border-b lg:border-b-0 lg:border-r border-[#F0E6D2] flex flex-col justify-between space-y-6">
              
              <div className="space-y-4">
                {/* Founder Badge Avatar */}
                <div className="flex items-center gap-3.5">
                  <div className="w-13 h-13 rounded-2xl bg-[#1D3557] text-white flex items-center justify-center font-display font-black text-xl shadow-xs border border-[#1D3557]">
                    HK
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-[#1D1D1D]">
                      Mr. Hirachand Kanunga
                    </h3>
                    <p className="text-[11px] font-bold text-[#E63946] uppercase tracking-wider">
                      Managing Director, ERA Snacks
                    </p>
                  </div>
                </div>

                {/* Founder Direct Quote Box */}
                <div className="bg-white rounded-2xl p-4.5 border border-[#F0E6D2] relative shadow-xs">
                  <Quote className="w-6 h-6 text-[#E63946]/20 absolute top-3 right-3 pointer-events-none" />
                  <p className="text-xs sm:text-sm text-[#2D241E] italic leading-relaxed relative z-10 font-medium">
                    "{BRAND_INFO.founder.quote}"
                  </p>
                </div>
              </div>

              {/* Authentic Experience Badge */}
              <div className="pt-3.5 border-t border-[#F0E6D2] space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#5A5A5A]">
                  <Award className="w-4 h-4 text-[#E63946] shrink-0" />
                  <span>30+ Years in Agro-Commodities & Processing</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#5A5A5A]">
                  <MapPin className="w-4 h-4 text-[#E63946] shrink-0" />
                  <span>Direct farmer tie-ups in Mithila, Bihar</span>
                </div>
              </div>

            </div>

            {/* Right: How ERA Works (The Real FMCG Way) */}
            <div className="lg:col-span-7 p-7 sm:p-9 space-y-5">
              <div className="space-y-2.5">
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#1D1D1D]">
                  Why we refused to sell ₹150 fancy tins
                </h3>
                <p className="text-xs sm:text-sm text-[#5A5A5A] leading-relaxed">
                  When other companies entered the Makhana market, they targeted airport lounges and high-end organic stores, packing fox nuts in expensive plastic canisters with English jargon.
                </p>
                <p className="text-xs sm:text-sm text-[#5A5A5A] leading-relaxed">
                  Under the leadership of <strong>Mr. Hirachand Kanunga</strong>, ERA Snacks took the opposite path: <em>"If a packet of biscuits or potato chips can be sold for ₹20 at every street corner, roasted Makhana can be sold for ₹20 too."</em>
                </p>
              </div>

              {/* 3 Core Grounded Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
                <div className="bg-[#FEF9F3] p-3.5 rounded-2xl border border-[#F0E6D2]">
                  <h4 className="font-bold text-[10px] text-[#E63946] uppercase tracking-wider mb-1">
                    Direct Sourcing
                  </h4>
                  <p className="text-xs text-[#5A5A5A]">
                    Direct procurement from Bihar farmer ponds, eliminating three layers of middlemen.
                  </p>
                </div>

                <div className="bg-[#FEF9F3] p-3.5 rounded-2xl border border-[#F0E6D2]">
                  <h4 className="font-bold text-[10px] text-[#E63946] uppercase tracking-wider mb-1">
                    Automated Roasting
                  </h4>
                  <p className="text-xs text-[#5A5A5A]">
                    Hygienic, automated hot-air roasters ensuring uniform crunch without excess oil.
                  </p>
                </div>

                <div className="bg-[#FEF9F3] p-3.5 rounded-2xl border border-[#F0E6D2]">
                  <h4 className="font-bold text-[10px] text-[#E63946] uppercase tracking-wider mb-1">
                    Kirana First
                  </h4>
                  <p className="text-xs text-[#5A5A5A]">
                    Built for the neighborhood mom-and-pop store that serves 95% of real India.
                  </p>
                </div>
              </div>

              {/* FSSAI & Quality Assurance */}
              <div className="pt-3 border-t border-[#F0E6D2] flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-[#5A5A5A]">
                <span className="flex items-center gap-1.5 text-emerald-800">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  100% Food Safety & FSSAI Standards
                </span>
                <span className="flex items-center gap-1.5 text-[#1D3557]">
                  <Factory className="w-4 h-4 text-[#457B9D]" />
                  State-of-the-Art Roasting Unit
                </span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
