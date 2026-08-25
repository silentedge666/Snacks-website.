import React, { useState } from 'react';
import { 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Sparkles,
  MessageCircleQuestion,
  Store,
  HeartPulse,
  Send
} from 'lucide-react';
import { FAQ_LIST } from '../data/brandData';

export const FaqSection: React.FC<{ onNavigateToContact: () => void }> = ({ onNavigateToContact }) => {
  const [openFaqId, setOpenFaqId] = useState<string>('faq-1');
  const [activeCategory, setActiveCategory] = useState<'All' | 'General' | 'Product & Health' | 'Retailers & Business' | 'Events & Bulk'>('All');

  const filteredFaqs = FAQ_LIST.filter((item) => {
    if (activeCategory === 'All') return true;
    return item.category === activeCategory;
  });

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? '' : id);
  };

  return (
    <section id="faq" className="py-14 sm:py-18 bg-[#FEF9F3] border-b border-[#F0E6D2] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-2.5">
          <div className="inline-flex items-center gap-2 bg-[#F1FAEE] text-[#457B9D] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-[#A8DADC]">
            <HelpCircle className="w-3.5 h-3.5 text-[#E63946]" />
            Frequently Asked Questions
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1D1D1D] tracking-tight">
            Got Questions about <span className="text-[#E63946]">ERA Snacks?</span>
          </h2>
          
          <p className="text-base sm:text-lg text-[#5A5A5A]">
            Everything you need to know about our ₹20 Makhana packs, ingredients, offline retail availability, and partnership terms.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-8">
          {(['All', 'General', 'Product & Health', 'Retailers & Business', 'Events & Bulk'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                activeCategory === cat
                  ? 'bg-[#E63946] text-white border-[#E63946] shadow-xs'
                  : 'bg-white text-[#5A5A5A] border-[#F0E6D2] hover:border-[#1D1D1D]'
              }`}
            >
              {cat === 'All' ? 'All Questions' : cat}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className={`bg-white rounded-3xl border transition-all overflow-hidden ${
                  isOpen ? 'border-[#E63946] shadow-xs' : 'border-[#F0E6D2] hover:border-[#D5C7B0]'
                }`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-4.5 sm:p-5 flex items-center justify-between gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <span className="shrink-0 w-7 h-7 rounded-full bg-[#FEF9F3] text-[#E63946] flex items-center justify-center font-display font-black text-xs border border-[#F0E6D2]">
                      Q
                    </span>
                    <h3 className="font-display font-bold text-sm sm:text-base text-[#1D1D1D]">
                      {faq.question}
                    </h3>
                  </div>

                  <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isOpen ? 'bg-[#E63946] text-white' : 'bg-[#FEF9F3] text-[#5A5A5A]'
                  }`}>
                    {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 sm:px-6 pt-1 text-xs sm:text-sm text-[#5A5A5A] leading-relaxed border-t border-[#F0E6D2] bg-[#FEF9F3] text-left">
                    <div className="pt-2.5 pl-10">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Unresolved Question Callout */}
        <div className="mt-9 text-center bg-white rounded-3xl p-5 border border-[#F0E6D2] shadow-xs max-w-xl mx-auto space-y-1.5">
          <p className="text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest">
            Still have a question?
          </p>
          <p className="text-xs text-[#1D1D1D]">
            Our consumer care and distributor desk is available Monday to Saturday, 9 AM – 7 PM.
          </p>
          <button
            onClick={onNavigateToContact}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E63946] hover:underline cursor-pointer pt-1"
          >
            <span>Contact Customer Support & Distribution Desk</span>
            <span>→</span>
          </button>
        </div>

      </div>
    </section>
  );
};
