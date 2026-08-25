import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Store, 
  Menu, 
  X, 
  PhoneCall, 
  Sparkles,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { BRAND_INFO } from '../data/brandData';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onOpenStoreSuggest: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, onOpenStoreSuggest }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Why ERA', id: 'why-era' },
    { label: 'The ₹20 Story', id: 'story' },
    { label: 'Our Flavours', id: 'flavours' },
    { label: 'Where to Buy', id: 'store-locator', highlight: true },
    { label: 'Retailers & Partners', id: 'retailers' },
    { label: 'Events & Bulk', id: 'events' },
    { label: 'About Us', id: 'about' },
  ];

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Top Banner - High Density Compact Banner */}
      <div className="bg-[#1D3557] text-[#F1FAEE] text-xs font-semibold py-1.5 px-4 text-center border-b border-[#14263E]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 mx-auto sm:mx-0">
            <span className="bg-[#E63946] text-white px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider">
              ₹20 Only
            </span>
            <span className="tracking-tight">{BRAND_INFO.taglineHindi} • Slow-Roasted Healthy Makhana for Every Indian</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-xs text-[#A8DADC]">
            <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#A8DADC]" />
              100% Roasted • 0% Palm Oil
            </span>
            <span className="opacity-40">•</span>
            <button 
              onClick={() => handleLinkClick('retailers')}
              className="hover:text-white underline underline-offset-2 font-bold uppercase tracking-wider text-[11px] cursor-pointer"
            >
              Distributor Desk
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header 
        className={`sticky top-0 z-40 transition-all duration-200 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-xs border-b border-[#F0E6D2]' 
            : 'bg-white border-b border-[#F0E6D2]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-18">
            
            {/* Logo & Brand Identity (High Density theme styling) */}
            <div 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2.5 cursor-pointer group"
              id="brand-logo-btn"
            >
              <div className="bg-[#E63946] text-white font-black text-2xl px-3 py-1 rounded shadow-xs group-hover:bg-[#C12E39] transition-colors leading-none">
                ERA
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold uppercase tracking-widest text-[#5A5A5A]">
                  Snacks
                </span>
                <span className="text-[10px] font-bold text-[#E63946] tracking-tight -mt-0.5">
                  Sehat bhi, Swaad bhi
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links (High Density theme typography) */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-xs font-bold uppercase tracking-tight">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`transition-colors cursor-pointer py-1.5 ${
                    link.highlight
                      ? 'text-[#E63946] font-black border-b-2 border-[#E63946]'
                      : 'text-[#2D2D2D] hover:text-[#E63946]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Action Buttons (High Density theme rounded-full buttons) */}
            <div className="hidden sm:flex items-center gap-2.5">
              <button
                onClick={() => handleLinkClick('store-locator')}
                className="flex items-center gap-1.5 bg-[#E63946] hover:bg-[#C12E39] text-white px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest shadow-xs transition-all cursor-pointer"
                id="header-find-store-btn"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Find a Store</span>
              </button>

              <button
                onClick={() => handleLinkClick('retailers')}
                className="flex items-center gap-1.5 bg-[#F1FAEE] hover:bg-[#E2F3DC] text-[#457B9D] border border-[#A8DADC] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all cursor-pointer"
                id="header-partner-btn"
              >
                <Store className="w-3.5 h-3.5" />
                <span>Partner</span>
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={() => handleLinkClick('store-locator')}
                className="bg-[#E63946] text-white px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1"
                aria-label="Find store"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Find</span>
              </button>
              
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-[#2D2D2D] hover:bg-[#F0E6D2] focus:outline-none"
                aria-label="Toggle menu"
                id="mobile-menu-btn"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-[#F0E6D2] px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top-2">
            <div className="bg-[#F1FAEE] p-3 rounded-2xl border border-[#A8DADC] mb-3 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#457B9D]">ERA ₹20 Everyday Makhana</p>
                <p className="text-[11px] text-[#5A5A5A]">100% Roasted • Sehat bhi, Swaad bhi</p>
              </div>
              <span className="text-sm font-black text-[#E63946] bg-white px-2.5 py-1 rounded-xl shadow-xs border border-[#A8DADC]">
                ₹20
              </span>
            </div>

            <div className="grid grid-cols-1 gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`w-full flex items-center justify-between text-left px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-tight ${
                    link.highlight
                      ? 'bg-[#E63946] text-white'
                      : 'text-[#2D2D2D] hover:bg-[#FEF9F3]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className={`w-4 h-4 ${link.highlight ? 'text-white' : 'text-neutral-400'}`} />
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-[#F0E6D2] grid grid-cols-2 gap-2">
              <button
                onClick={() => handleLinkClick('retailers')}
                className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-[#F1FAEE] text-[#457B9D] text-xs font-bold uppercase tracking-wider rounded-xl border border-[#A8DADC]"
              >
                <Store className="w-3.5 h-3.5" />
                Retailer Desk
              </button>

              <button
                onClick={onOpenStoreSuggest}
                className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-[#FDFCF0] text-[#9B8220] text-xs font-bold uppercase tracking-wider rounded-xl border border-[#E9D8A6]"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Suggest Kirana
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
