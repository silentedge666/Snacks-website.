import React, { useState } from 'react';
import { 
  GraduationCap, 
  Briefcase, 
  PartyPopper, 
  CheckCircle2, 
  Send, 
  Sparkles,
  Building,
  PackageOpen,
  Phone
} from 'lucide-react';
import { EventInquiry } from '../types';

export const InstitutionalEvents: React.FC = () => {
  const [eventData, setEventData] = useState({
    contactName: '',
    organizationName: '',
    eventType: 'College Fest / Sports' as const,
    city: '',
    phone: '',
    approxPackCount: '200 - 500 Packs',
    tentativeDate: '',
    customRequirements: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [inquiryId, setInquiryId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventData.contactName || !eventData.phone || !eventData.organizationName) return;

    setInquiryId('ERA-EVT-' + Math.floor(10000 + Math.random() * 90000));
    setIsSubmitted(true);
  };

  const useCases = [
    {
      icon: <GraduationCap className="w-6 h-6 text-[#E05A1B]" />,
      title: 'College Cultural & Sports Fests',
      description: 'Healthy, pocket-friendly ₹20 energy snack kits for student participants, volunteer crews, and fest stalls.',
      badge: 'Student Favourite',
    },
    {
      icon: <Briefcase className="w-6 h-6 text-amber-600" />,
      title: 'Corporate Cafeterias & Pantries',
      description: 'Replace greasy samosas and deep-fried biscuits with slow-roasted, guilt-free 4 PM crunch packs.',
      badge: 'Monthly Supply',
    },
    {
      icon: <Building className="w-6 h-6 text-emerald-600" />,
      title: 'Exhibitions, Marathons & Seminars',
      description: 'Clean, mess-free delegate welcome bags, healthy runner kits, and branded conference snack boxes.',
      badge: 'Bulk Cartons',
    },
    {
      icon: <PartyPopper className="w-6 h-6 text-rose-600" />,
      title: 'Weddings & Celebrations',
      description: 'Traditional auspicious Indian Fox Nuts curated in gift hampers and travel snack packs for guests.',
      badge: 'Gift Hampers',
    },
  ];

  return (
    <section id="events" className="py-14 sm:py-18 bg-[#FEF9F3] border-b border-[#F0E6D2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-2.5">
          <div className="inline-flex items-center gap-2 bg-[#F1FAEE] text-[#457B9D] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-[#A8DADC]">
            <PackageOpen className="w-3.5 h-3.5 text-[#E63946]" />
            Colleges, Corporates & Institutions
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1D1D1D] tracking-tight">
            Bulk Snacking for <br className="hidden sm:inline" />
            <span className="text-[#E63946]">Colleges, Events & Pantries</span>
          </h2>
          
          <p className="text-base sm:text-lg text-[#5A5A5A]">
            Need 100 to 10,000+ packets for a college event, marathon, corporate pantry, or wedding? We deliver fresh factory-sealed batches at direct institutional rates.
          </p>
        </div>

        {/* 4 Use Case Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {useCases.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-5 border border-[#F0E6D2] shadow-xs flex flex-col justify-between hover:border-[#E63946] transition-all text-left group"
            >
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#FEF9F3] flex items-center justify-center border border-[#F0E6D2]">
                    {item.icon}
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-[#457B9D] bg-[#F1FAEE] px-2 py-0.5 rounded-full border border-[#A8DADC]">
                    {item.badge}
                  </span>
                </div>

                <h3 className="font-display font-bold text-base text-[#1D1D1D] mb-1.5 leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs text-[#5A5A5A] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-[#F0E6D2] text-[10px] font-bold uppercase tracking-wider text-[#E63946]">
                ✓ Custom Assorted Flavour Mix Available
              </div>
            </div>
          ))}
        </div>

        {/* High Density Event Enquiry Box */}
        <div className="bg-white rounded-3xl p-6 sm:p-9 border border-[#F0E6D2] max-w-4xl mx-auto shadow-xs text-left">
          {isSubmitted ? (
            <div className="text-center py-8 space-y-3">
              <div className="w-14 h-14 bg-[#F1FAEE] text-emerald-700 rounded-full flex items-center justify-center mx-auto border border-[#A8DADC]">
                <CheckCircle2 className="w-8 h-8 text-emerald-600" />
              </div>
              <h4 className="font-display font-bold text-2xl text-[#1D1D1D]">
                Event Requirement Submitted!
              </h4>
              <p className="text-sm text-[#5A5A5A]">
                Thanks, <strong className="text-[#1D1D1D]">{eventData.contactName}</strong> from <strong className="text-[#1D1D1D]">{eventData.organizationName}</strong>.
              </p>
              <p className="text-xs text-[#5A5A5A]">
                Your reference is <span className="font-mono font-bold text-[#E63946] bg-[#FEF9F3] px-2 py-0.5 rounded-full border border-[#F0E6D2]">{inquiryId}</span>. Our institutional manager will send the bulk quotation on <strong className="text-[#1D1D1D]">{eventData.phone}</strong> today.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="mt-3 text-xs font-bold uppercase tracking-wider text-[#E63946] hover:underline cursor-pointer"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#F0E6D2] pb-3 mb-2">
                <div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-[#1D1D1D]">
                    Get Instant Institutional Bulk Rates
                  </h3>
                  <p className="text-xs text-[#5A5A5A]">
                    Direct factory dispatch with assorted Desi Masala, Pink Salt & Tomato flavours.
                  </p>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#15803D] bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  Bulk Discounts Apply
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                    Contact Person Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={eventData.contactName}
                    onChange={(e) => setEventData({ ...eventData, contactName: e.target.value })}
                    placeholder="e.g. Ananya Sen"
                    className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2.5 text-xs text-[#1D1D1D] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                    College / Company / Event Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={eventData.organizationName}
                    onChange={(e) => setEventData({ ...eventData, organizationName: e.target.value })}
                    placeholder="e.g. IIT Delhi Fest / InfoTech Solutions"
                    className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2.5 text-xs text-[#1D1D1D] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                    Occasion / Category:
                  </label>
                  <select
                    value={eventData.eventType}
                    onChange={(e) => setEventData({ ...eventData, eventType: e.target.value as any })}
                    className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2.5 text-xs text-[#1D1D1D] font-medium focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white cursor-pointer"
                  >
                    <option value="College Fest / Sports">College Fest / Sports Meet</option>
                    <option value="Corporate Pantry">Corporate Pantry Regular Supply</option>
                    <option value="Exhibition / Conference">Conference / Marathon Kit</option>
                    <option value="Wedding / Gift Hamper">Wedding / Gift Hamper</option>
                    <option value="Other">Other Requirement</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={eventData.city}
                    onChange={(e) => setEventData({ ...eventData, city: e.target.value })}
                    placeholder="e.g. Mumbai / Delhi"
                    className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2.5 text-xs text-[#1D1D1D] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                    Quantity Required:
                  </label>
                  <select
                    value={eventData.approxPackCount}
                    onChange={(e) => setEventData({ ...eventData, approxPackCount: e.target.value })}
                    className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2.5 text-xs text-[#1D1D1D] font-medium focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white cursor-pointer"
                  >
                    <option value="100 - 250 Packs">100 – 250 Packs</option>
                    <option value="250 - 500 Packs">250 – 500 Packs</option>
                    <option value="500 - 1500 Packs">500 – 1,500 Packs</option>
                    <option value="1500 - 5000+ Packs">1,500 – 5,000+ Packs</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                    Contact Phone (WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={eventData.phone}
                    onChange={(e) => setEventData({ ...eventData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2.5 text-xs text-[#1D1D1D] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                    Tentative Delivery Date / Month
                  </label>
                  <input
                    type="text"
                    value={eventData.tentativeDate}
                    onChange={(e) => setEventData({ ...eventData, tentativeDate: e.target.value })}
                    placeholder="e.g. Next week / 15th of next month"
                    className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2.5 text-xs text-[#1D1D1D] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#1D3557] hover:bg-[#152740] text-white py-3 rounded-full text-xs font-bold uppercase tracking-widest shadow-xs transition-all cursor-pointer"
                id="event-enquiry-submit-btn"
              >
                <Send className="w-3.5 h-3.5 text-white" />
                <span>Send an Enquiry</span>
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
};
