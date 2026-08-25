import React, { useState } from 'react';
import { 
  Store, 
  TrendingUp, 
  Truck, 
  Layers, 
  CheckCircle2, 
  PhoneCall, 
  Send, 
  Sparkles,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { RETAILER_BENEFITS } from '../data/brandData';
import { PartnerInquiry } from '../types';

export const PartnerSection: React.FC = () => {
  const [partnerType, setPartnerType] = useState<'Retailer' | 'Distributor' | 'Wholesaler' | 'Super Stockist'>('Retailer');
  const [formData, setFormData] = useState({
    fullName: '',
    businessName: '',
    city: '',
    state: '',
    pincode: '',
    phone: '',
    monthlyVolumeBoxes: '10-25 Boxes (Starter Pack)',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [refId, setRefId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.city) return;

    const generatedRef = 'ERA-PTR-' + Math.floor(100000 + Math.random() * 900000);
    setRefId(generatedRef);
    setIsSubmitted(true);
  };

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent(
      `Namaste ERA Snacks Team! I am interested in partnering as a ${partnerType}.\nName: ${formData.fullName || 'Retail Partner'}\nShop/Firm: ${formData.businessName || 'Grocery Store'}\nCity: ${formData.city || 'India'}\nPlease send distribution catalog and pricing.`
    );
    window.open(`https://wa.me/919876543210?text=${text}`, '_blank');
  };

  return (
    <section id="retailers" className="py-14 sm:py-18 bg-white border-b border-[#F0E6D2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-2.5">
          <div className="inline-flex items-center gap-2 bg-[#F1FAEE] text-[#457B9D] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-[#A8DADC]">
            <Store className="w-3.5 h-3.5 text-[#E63946]" />
            B2B & Trade Distribution
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1D1D1D] tracking-tight">
            Want ERA Snacks <br className="hidden sm:inline" />
            <span className="text-[#E63946]">in Your Store or Region?</span>
          </h2>
          
          <p className="text-base sm:text-lg text-[#5A5A5A]">
            Join 4,500+ Kirana shops, modern trade retailers, and FMCG distributors selling India’s fastest-moving ₹20 healthy snack.
          </p>
        </div>

        {/* 4 Retailer Benefits Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {RETAILER_BENEFITS.map((benefit, idx) => (
            <div 
              key={idx}
              className="bg-[#FEF9F3] rounded-3xl p-5 border border-[#F0E6D2] shadow-xs flex flex-col justify-between text-left group hover:border-[#E63946] transition-all"
            >
              <div>
                <span className="inline-block bg-white text-[#E63946] text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border border-[#F0E6D2] mb-3 shadow-xs">
                  {benefit.metric}
                </span>
                <h3 className="font-display font-bold text-base text-[#1D1D1D] mb-1.5 leading-snug">
                  {benefit.title}
                </h3>
                <p className="text-xs text-[#5A5A5A] leading-relaxed">
                  {benefit.description}
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-[#F0E6D2] flex items-center gap-1.5 text-[11px] font-bold text-emerald-800">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Zero Compromise Supply</span>
              </div>
            </div>
          ))}
        </div>

        {/* Partner Application Portal Card */}
        <div className="bg-white rounded-3xl border border-[#F0E6D2] shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left Col: Partner Type Selector & Trust Highlights in Navy */}
            <div className="lg:col-span-5 bg-[#1D3557] text-white p-7 sm:p-10 flex flex-col justify-between space-y-6 text-left">
              
              <div className="space-y-3">
                <div className="inline-block bg-[#E63946] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                  Partner Enquiry Desk
                </div>

                <h3 className="font-display font-bold text-2xl sm:text-3xl text-white leading-tight">
                  Start stocking ERA Snacks in 48 hours.
                </h3>

                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  Whether you run a single corner Kirana or distribute across 5 districts, our dedicated FMCG sales managers will assist you with sample boxes, counter hangers, and special introductory trade schemes.
                </p>
              </div>

              {/* Trade Type Selection */}
              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-white/80 uppercase tracking-widest">
                  Select Your Business Type:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['Retailer', 'Distributor', 'Wholesaler', 'Super Stockist'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setPartnerType(type)}
                      className={`p-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-center transition-all cursor-pointer border ${
                        partnerType === type
                          ? 'bg-[#E63946] text-white border-[#E63946] shadow-xs'
                          : 'bg-white/10 text-white border-white/15 hover:bg-white/20'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Direct Quick WhatsApp Connect */}
              <div className="pt-4 border-t border-white/15">
                <p className="text-xs text-white/80 mb-2">Prefer instant communication?</p>
                <button
                  onClick={handleWhatsAppDirect}
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold py-3 px-4 rounded-full text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
                >
                  <span>Chat directly on WhatsApp</span>
                </button>
              </div>

            </div>

            {/* Right Col: Interactive Partner Form */}
            <div className="lg:col-span-7 p-7 sm:p-10 bg-white text-left">
              {isSubmitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-14 h-14 bg-[#F1FAEE] text-emerald-700 rounded-full flex items-center justify-center mx-auto border border-[#A8DADC]">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h4 className="font-display font-bold text-2xl text-[#1D1D1D]">
                    Enquiry Received!
                  </h4>
                  <p className="text-sm text-[#5A5A5A] max-w-md mx-auto">
                    Thank you, <strong className="text-[#1D1D1D]">{formData.fullName}</strong>. Your partner reference number is <span className="font-mono font-bold text-[#E63946] bg-[#FEF9F3] px-2 py-0.5 rounded-full border border-[#F0E6D2]">{refId}</span>.
                  </p>
                  <p className="text-xs text-[#5A5A5A] max-w-sm mx-auto">
                    Our regional territory sales officer will call you on <strong className="text-[#1D1D1D]">{formData.phone}</strong> within 24 working hours with sample kits and retail margin rates.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        fullName: '',
                        businessName: '',
                        city: '',
                        state: '',
                        pincode: '',
                        phone: '',
                        monthlyVolumeBoxes: '10-25 Boxes (Starter Pack)',
                        message: '',
                      });
                    }}
                    className="mt-4 inline-block text-xs font-bold uppercase tracking-wider text-[#E63946] hover:underline cursor-pointer"
                  >
                    Submit another trade enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="flex items-center justify-between border-b border-[#F0E6D2] pb-3 mb-2">
                    <h4 className="font-display font-bold text-lg text-[#1D1D1D]">
                      {partnerType} Onboarding Form
                    </h4>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#457B9D] bg-[#F1FAEE] px-2.5 py-1 rounded-full border border-[#A8DADC]">
                      Introductory Scheme Live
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
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="e.g. Rajesh Kumar"
                        className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2.5 text-xs text-[#1D1D1D] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                        Shop / Firm / Agency Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.businessName}
                        onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                        placeholder="e.g. Mahavir Daily Provisions"
                        className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2.5 text-xs text-[#1D1D1D] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div>
                      <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                        City / Town *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="e.g. Indore / Pune"
                        className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2.5 text-xs text-[#1D1D1D] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                        State *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        placeholder="e.g. Maharashtra"
                        className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2.5 text-xs text-[#1D1D1D] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                        Pincode
                      </label>
                      <input
                        type="text"
                        value={formData.pincode}
                        onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                        placeholder="e.g. 452001"
                        className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2.5 text-xs text-[#1D1D1D] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                        Mobile Number (WhatsApp) *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2.5 text-xs text-[#1D1D1D] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                        Estimated Initial Order:
                      </label>
                      <select
                        value={formData.monthlyVolumeBoxes}
                        onChange={(e) => setFormData({ ...formData, monthlyVolumeBoxes: e.target.value })}
                        className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2.5 text-xs text-[#1D1D1D] font-bold focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white cursor-pointer"
                      >
                        <option value="10-25 Boxes (Starter Trial)">10 – 25 Boxes (Starter Trial)</option>
                        <option value="25-100 Boxes (Regular Kirana)">25 – 100 Boxes (Regular Kirana)</option>
                        <option value="100-500 Boxes (Wholesale/Town)">100 – 500 Boxes (Wholesale/Town)</option>
                        <option value="500+ Boxes (District Super Stockist)">500+ Boxes (District Super Stockist)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                      Any specific requirement or existing distribution routes:
                    </label>
                    <textarea
                      rows={2}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="e.g. We supply to 60 Kiranas in West Delhi area..."
                      className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2 text-xs text-[#1D1D1D] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-[#E63946] hover:bg-[#C12E39] text-white py-3 rounded-full text-xs font-bold uppercase tracking-widest shadow-xs hover:shadow-md transition-all cursor-pointer"
                    id="partner-submit-btn"
                  >
                    <span>Become a Partner</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <p className="text-[10px] text-[#5A5A5A] text-center pt-1 uppercase tracking-tight">
                    🔒 Direct FMCG manufacturer pricing • Zero registration charges
                  </p>
                </form>
              )}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
