import React, { useState } from 'react';
import { 
  Store, 
  MapPin, 
  CheckCircle2, 
  Send, 
  X, 
  Sparkles,
  Phone
} from 'lucide-react';

interface StoreSuggestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StoreSuggestModal: React.FC<StoreSuggestModalProps> = ({ isOpen, onClose }) => {
  const [storeName, setStoreName] = useState('');
  const [locality, setLocality] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storeName || !locality || !city) return;
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 border border-[#F0E6D2] shadow-xl relative animate-in fade-in zoom-in-95 text-left">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-7 h-7 rounded-full bg-[#FEF9F3] border border-[#F0E6D2] hover:bg-neutral-100 flex items-center justify-center text-[#5A5A5A] font-bold transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-3.5">
            <div className="w-14 h-14 bg-[#F1FAEE] text-emerald-700 rounded-full flex items-center justify-center mx-auto border border-[#A8DADC]">
              <CheckCircle2 className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="font-display font-bold text-2xl text-[#1D1D1D]">
              Store Suggestion Recorded!
            </h3>
            <p className="text-sm text-[#5A5A5A]">
              Thank you for helping us bring ₹20 ERA Makhana to <strong className="text-[#1D1D1D]">{storeName}</strong> in {locality}, {city}.
            </p>
            <p className="text-xs text-[#5A5A5A]">
              Our regional distribution team will visit this store with complimentary sample kits this week!
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setStoreName('');
                setLocality('');
                setCity('');
                setPincode('');
                setUserPhone('');
                onClose();
              }}
              className="mt-3 bg-[#E63946] hover:bg-[#C12E39] text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-xs cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#E63946] uppercase tracking-wider bg-[#F1FAEE] px-2.5 py-0.5 rounded-full border border-[#A8DADC]">
                <Store className="w-3.5 h-3.5" />
                <span>Demand ERA in Your Area</span>
              </div>
              <h3 className="font-display font-bold text-xl text-[#1D1D1D]">
                Suggest Your Local Kirana Store
              </h3>
              <p className="text-xs text-[#5A5A5A]">
                Tell us which shop you visit for snacks, and our field team will make sure ₹20 ERA packs are stocked there.
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              <div>
                <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                  Local Shop / Store Name *
                </label>
                <input
                  type="text"
                  required
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  placeholder="e.g. Laxmi Kirana & General Store"
                  className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2 text-xs text-[#1D1D1D] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                  Area / Locality / Landmark *
                </label>
                <input
                  type="text"
                  required
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  placeholder="e.g. Near Bus Stand, Sector 14"
                  className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2 text-xs text-[#1D1D1D] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                    City / Town *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Jaipur"
                    className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2 text-xs text-[#1D1D1D] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                    Pincode (Optional)
                  </label>
                  <input
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="e.g. 302001"
                    className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2 text-xs text-[#1D1D1D] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                  Your WhatsApp Number (Optional, for stock alert)
                </label>
                <input
                  type="tel"
                  value={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2 text-xs text-[#1D1D1D] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-[#E63946] hover:bg-[#C12E39] text-white py-3 rounded-full font-bold text-xs uppercase tracking-widest shadow-xs transition-all cursor-pointer mt-2"
            >
              <Send className="w-3.5 h-3.5 text-white" />
              <span>Submit Store Request</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
