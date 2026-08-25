import React from 'react';
import { 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Mail, 
  Heart, 
  Sparkles,
  ArrowUp
} from 'lucide-react';
import { BRAND_INFO } from '../data/brandData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1D3557] text-white/80 pt-12 pb-7 border-t-4 border-[#E63946] relative text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          
          {/* Col 1: Brand & Philosophy */}
          <div className="lg:col-span-4 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-[#E63946] rounded-xl flex items-center justify-center text-white shadow-xs">
                <span className="font-display font-black text-lg leading-none">ERA</span>
              </div>
              <div>
                <span className="font-display font-black text-lg text-white block">
                  ERA Snacks
                </span>
                <span className="text-xs font-bold text-white/80">
                  {BRAND_INFO.taglineHindi}
                </span>
              </div>
            </div>

            <p className="text-xs text-white/70 leading-relaxed max-w-sm">
              ERA Snacks makes nutritious, slow-roasted Makhana accessible and pocket-friendly for every Indian household at just ₹20. Zero palm oil, 100% vegetarian, authentic desi crunch.
            </p>

            {/* FMCG Quality Badges */}
            <div className="pt-1 flex flex-wrap items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider">
              <span className="flex items-center gap-1 bg-white/10 text-emerald-400 px-2.5 py-1 rounded-full border border-white/15">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                100% Vegetarian
              </span>
              <span className="bg-white/10 text-white/90 px-2.5 py-1 rounded-full border border-white/15">
                0% Palm Oil
              </span>
              <span className="bg-[#E63946] text-white px-2.5 py-1 rounded-full">
                ₹20 Everyday Pack
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-3 space-y-2.5">
            <h4 className="font-display font-black text-xs text-white uppercase tracking-widest">
              Explore ERA Snacks
            </h4>
            <ul className="space-y-1.5 text-xs text-white/70">
              <li>
                <button 
                  onClick={() => onNavigate('why-era')} 
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Why ERA (4 Pillars)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('story')} 
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  The ₹20 Makhana Story
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('flavours')} 
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Our 4 Desi Flavours
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('store-locator')} 
                  className="hover:text-[#E63946] transition-colors text-white font-bold cursor-pointer flex items-center gap-1"
                >
                  <span>📍 Where to Buy (Store Locator)</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('about')} 
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Mr. Hirachand Kanunga
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Trade & Events */}
          <div className="lg:col-span-2 space-y-2.5">
            <h4 className="font-display font-black text-xs text-white uppercase tracking-widest">
              B2B & Partnerships
            </h4>
            <ul className="space-y-1.5 text-xs text-white/70">
              <li>
                <button 
                  onClick={() => onNavigate('retailers')} 
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Retailer Enquiry
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('retailers')} 
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Distributor Registration
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('events')} 
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  College Fests & Sports
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('events')} 
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Corporate Pantries
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('faq')} 
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Trade FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Consumer Helpdesk & Compliance */}
          <div className="lg:col-span-3 space-y-2.5 text-xs text-white/70">
            <h4 className="font-display font-black text-xs text-white uppercase tracking-widest">
              Consumer Care
            </h4>
            <p>
              Toll-Free Helpline:<br />
              <strong className="text-white text-sm font-bold">1800-266-4372</strong>
            </p>
            <p>
              Email Support:<br />
              <strong className="text-white font-bold">care@erasnacks.com</strong>
            </p>
            <div className="pt-2 border-t border-white/15 text-[10px] text-white/60">
              <p>FSSAI Lic. No. 10021021000845</p>
              <p className="mt-0.5">Manufactured & Marketed in India</p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} ERA Agro Foods & Snacks Pvt. Ltd.</span>
            <span>•</span>
            <span className="text-white font-semibold">Sehat bhi, Swaad bhi.</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[10px] text-white/80 font-bold uppercase tracking-wider">
              🇮🇳 Sourced from Mithila, Bihar
            </span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 bg-white/15 hover:bg-white/25 text-white px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              aria-label="Scroll to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
