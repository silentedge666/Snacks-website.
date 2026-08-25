import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MessageSquare, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  Building2,
  Headphones
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Feedback',
    message: '',
  });

  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;
    setIsSent(true);
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/919876543210?text=Namaste%20ERA%20Snacks%20Team!%20I%20have%20an%20inquiry.', '_blank');
  };

  return (
    <section id="contact" className="py-14 sm:py-18 bg-[#FEF9F3] border-b border-[#F0E6D2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-2.5">
          <div className="inline-flex items-center gap-2 bg-[#F1FAEE] text-[#457B9D] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-[#A8DADC]">
            <Headphones className="w-3.5 h-3.5 text-[#E63946]" />
            Connect With Us
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1D1D1D] tracking-tight">
            We’d Love to <span className="text-[#E63946]">Hear From You</span>
          </h2>
          
          <p className="text-base sm:text-lg text-[#5A5A5A]">
            Whether you have customer feedback on our crunchy flavours, want to report a store, or need business guidance, our Indian support team is here.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Direct Contact Details & WhatsApp Card */}
          <div className="lg:col-span-5 space-y-5 text-left">
            
            {/* Quick WhatsApp Connect Banner */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#F0E6D2] shadow-xs space-y-3.5">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-[#F1FAEE] border border-[#A8DADC] flex items-center justify-center text-[#25D366]">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[#1D1D1D]">
                    WhatsApp Direct Desk
                  </h3>
                  <p className="text-xs text-[#5A5A5A]">
                    Instant response for retailers & consumers
                  </p>
                </div>
              </div>

              <p className="text-xs text-[#5A5A5A] leading-relaxed">
                Connect directly with our support team on WhatsApp for fast stock enquiries, order updates, and distributor assistance.
              </p>

              <button
                onClick={handleWhatsApp}
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white py-2.5 px-4 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-xs cursor-pointer"
              >
                <span>Chat on WhatsApp (+91 98765 43210)</span>
              </button>
            </div>

            {/* Helpline & Email Box */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#F0E6D2] shadow-xs space-y-4 text-xs text-[#5A5A5A]">
              
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#FEF9F3] border border-[#F0E6D2] flex items-center justify-center text-[#E63946] shrink-0 mt-0.5">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#1D1D1D] text-xs uppercase tracking-wider">Consumer Care Helpline</h4>
                  <p className="text-[#5A5A5A]">Toll Free: 1800-266-4372</p>
                  <p className="text-[#5A5A5A]">Direct: +91 11-4567 8900</p>
                  <p className="text-[10px] text-[#5A5A5A] mt-0.5">Mon to Sat: 9:00 AM – 7:00 PM IST</p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#F0E6D2] pt-3.5">
                <div className="w-8 h-8 rounded-xl bg-[#FEF9F3] border border-[#F0E6D2] flex items-center justify-center text-[#457B9D] shrink-0 mt-0.5">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#1D1D1D] text-xs uppercase tracking-wider">Official Email Enquiries</h4>
                  <p className="text-[#5A5A5A]">General & Feedback: <a href="mailto:care@erasnacks.com" className="text-[#E63946] hover:underline font-semibold">care@erasnacks.com</a></p>
                  <p className="text-[#5A5A5A]">Trade & B2B: <a href="mailto:partner@erasnacks.com" className="text-[#E63946] hover:underline font-semibold">partner@erasnacks.com</a></p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#F0E6D2] pt-3.5">
                <div className="w-8 h-8 rounded-xl bg-[#FEF9F3] border border-[#F0E6D2] flex items-center justify-center text-[#1D3557] shrink-0 mt-0.5">
                  <Building2 className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#1D1D1D] text-xs uppercase tracking-wider">Corporate & Processing Hub</h4>
                  <p className="text-[#5A5A5A]">
                    ERA Agro Foods & Snacks Pvt. Ltd.<br />
                    Plot 18, GIDC Food Processing Park, Sanand,<br />
                    Ahmedabad, Gujarat 382110, India.
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Send a Message Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#F0E6D2] shadow-xs text-left">
            {isSent ? (
              <div className="text-center py-10 space-y-3.5">
                <div className="w-14 h-14 bg-[#F1FAEE] text-emerald-700 rounded-full flex items-center justify-center mx-auto border border-[#A8DADC]">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                </div>
                <h4 className="font-display font-bold text-2xl text-[#1D1D1D]">
                  Message Sent Successfully!
                </h4>
                <p className="text-sm text-[#5A5A5A] max-w-md mx-auto">
                  Thank you, <strong className="text-[#1D1D1D]">{formData.name}</strong>. Our customer relations desk has received your note and will get back to you shortly.
                </p>
                <button
                  onClick={() => {
                    setIsSent(false);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      subject: 'General Feedback',
                      message: '',
                    });
                  }}
                  className="text-xs font-bold uppercase tracking-wider text-[#E63946] hover:underline cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <h3 className="font-display font-bold text-xl text-[#1D1D1D]">
                    Send a Direct Message
                  </h3>
                  <p className="text-xs text-[#5A5A5A] mt-0.5">
                    Have feedback on a ₹20 packet, flavour suggestion, or general query?
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                  <div>
                    <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Priya Sharma"
                      className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2.5 text-xs text-[#1D1D1D] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                      Contact Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2.5 text-xs text-[#1D1D1D] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. priya@gmail.com"
                      className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2.5 text-xs text-[#1D1D1D] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                      Topic / Reason
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2.5 text-xs text-[#1D1D1D] font-medium focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white cursor-pointer"
                    >
                      <option value="General Feedback">Product Taste & Crunch Feedback</option>
                      <option value="Store Stock Query">Unable to find store in my area</option>
                      <option value="Retailer Enquiry">Retailer / Kirana Store Enquiry</option>
                      <option value="Institutional & Events">College Fest / Event Bulk Supply</option>
                      <option value="Quality Concern">Product Quality Note</option>
                      <option value="Other">Other Enquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                    Your Message *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us what's on your mind..."
                    className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2 text-xs text-[#1D1D1D] focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-[#E63946] hover:bg-[#C12E39] text-white py-3 rounded-full font-bold text-xs uppercase tracking-widest shadow-xs hover:shadow-md transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-white" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
