import React, { useState } from 'react';
import { 
  Sparkles, 
  Coins, 
  Flame, 
  Check, 
  X, 
  ArrowRight, 
  Heart, 
  Coffee, 
  ShieldAlert, 
  ShieldCheck,
  TrendingDown
} from 'lucide-react';
import { SNACK_COMPARISON } from '../data/brandData';

export const TwentyRupeeStory: React.FC<{ onFindStore: () => void }> = ({ onFindStore }) => {
  const [dailyPacks, setDailyPacks] = useState<number>(1);

  // Calculations for interactive 4 PM snack switcher
  const monthlySavingsPalmOilGrams = dailyPacks * 30 * 9; // ~9g palm oil saved per bag compared to chips
  const monthlyProteinGainedGrams = Math.round(dailyPacks * 30 * 2.5); // ~2.5g protein per pack
  const monthlySpend = dailyPacks * 30 * 20;

  return (
    <section id="story" className="py-14 sm:py-18 bg-[#FEF9F3] border-b border-[#F0E6D2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-2.5">
          <div className="inline-flex items-center gap-2 bg-[#F1FAEE] text-[#457B9D] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-[#A8DADC]">
            <Coins className="w-3.5 h-3.5 text-[#E63946]" />
            The ₹20 Revolution
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1D1D1D] tracking-tight">
            “Good Makhana shouldn’t be expensive.”
          </h2>
          
          <p className="text-base sm:text-lg text-[#5A5A5A] font-normal leading-relaxed">
            Why was one of India’s most nutritious traditional superfoods priced out of reach of the everyday consumer? Here is how ERA Snacks changed the equation.
          </p>
        </div>

        {/* The 3-Step Visual Story Bento Arc */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-10">
          
          {/* Step 1: The Problem */}
          <div className="bg-white rounded-3xl p-6 border border-[#F0E6D2] shadow-xs relative flex flex-col justify-between">
            <div>
              <div className="w-9 h-9 rounded-2xl bg-red-100 text-red-700 flex items-center justify-center font-black text-sm mb-3">
                01
              </div>
              <h3 className="font-display font-bold text-lg text-[#1D1D1D] mb-2">
                The Luxury Snobbery
              </h3>
              <p className="text-xs text-[#5A5A5A] leading-relaxed">
                Walk into a modern supermarket or airport, and Makhana is packed in fancy jars for <span className="font-bold text-red-700">₹150 to ₹250</span>. Good health became a status symbol rather than a daily habit.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#F0E6D2] flex items-center gap-2 text-[11px] font-bold text-red-800 bg-red-50/80 p-2.5 rounded-2xl">
              <X className="w-3.5 h-3.5 text-red-600 shrink-0" />
              <span>Out of reach for 90% of Indian snackers</span>
            </div>
          </div>

          {/* Step 2: The Default Habit */}
          <div className="bg-white rounded-3xl p-6 border border-[#F0E6D2] shadow-xs relative flex flex-col justify-between">
            <div>
              <div className="w-9 h-9 rounded-2xl bg-[#FFC300]/20 text-[#B45309] flex items-center justify-center font-black text-sm mb-3">
                02
              </div>
              <h3 className="font-display font-bold text-lg text-[#1D1D1D] mb-2">
                The ₹20 Junk Trap
              </h3>
              <p className="text-xs text-[#5A5A5A] leading-relaxed">
                When a college student or commuter has a 4 PM hunger pang, they instinctively grab a <span className="font-bold text-amber-800">₹10 or ₹20 packet of fried chips</span> loaded with palm oil, sodium, and artificial powders.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#F0E6D2] flex items-center gap-2 text-[11px] font-bold text-amber-900 bg-amber-50/80 p-2.5 rounded-2xl">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>Cheap, but takes a heavy toll on daily health</span>
            </div>
          </div>

          {/* Step 3: The ERA Solution */}
          <div className="bg-[#1D3557] rounded-3xl p-6 border border-[#1D3557] shadow-sm relative text-white flex flex-col justify-between">
            <div>
              <div className="w-9 h-9 rounded-2xl bg-[#E63946] text-white flex items-center justify-center font-black text-sm mb-3">
                03
              </div>
              <h3 className="font-display font-bold text-lg text-white mb-2">
                The ₹20 ERA Solution
              </h3>
              <p className="text-xs text-white/80 leading-relaxed">
                By working straight with harvesting clusters in Bihar and running efficient roasting lines, ERA Snacks created a crisp <span className="font-black text-[#FFC300]">₹20 Makhana pack</span> for every Kirana shelf in India.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 text-[11px] font-bold text-[#F1FAEE] bg-white/10 p-2.5 rounded-2xl">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FFC300] shrink-0" />
              <span>Real roasted nutrition at the price of chips</span>
            </div>
          </div>

        </div>

        {/* Clear Comparison Table in High Density Palette */}
        <div className="bg-white rounded-3xl border border-[#F0E6D2] shadow-xs overflow-hidden mb-10">
          
          <div className="bg-[#1D3557] text-white px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                Honest Comparison: The 4 PM Chai Snack
              </h3>
              <p className="text-xs text-[#A8DADC]">
                See why switching to ERA Snacks at ₹20 is a no-brainer for your family.
              </p>
            </div>
            <span className="bg-[#E63946] text-white px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
              Real Indian Value
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#FEF9F3] text-[#2D2D2D] border-b border-[#F0E6D2]">
                  <th className="py-3 px-4 sm:px-6 font-bold uppercase tracking-wider text-[11px]">Snack Criteria</th>
                  <th className="py-3 px-4 sm:px-6 font-black text-[#E63946] bg-[#F1FAEE] border-x border-[#A8DADC] uppercase tracking-wider text-[11px]">
                    ERA Makhana (₹20)
                  </th>
                  <th className="py-3 px-4 sm:px-6 font-semibold text-[#5A5A5A] uppercase tracking-wider text-[11px]">Ordinary Fried Chips (₹20)</th>
                  <th className="py-3 px-4 sm:px-6 font-semibold text-[#5A5A5A] hidden md:table-cell uppercase tracking-wider text-[11px]">Luxury Brand Makhana</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0E6D2]">
                {SNACK_COMPARISON.map((row, i) => (
                  <tr key={i} className="hover:bg-[#FEF9F3] transition-colors">
                    <td className="py-3 px-4 sm:px-6 font-bold text-[#1D1D1D]">
                      {row.feature}
                    </td>
                    <td className="py-3 px-4 sm:px-6 font-bold text-[#1D3557] bg-[#F1FAEE]/60 border-x border-[#A8DADC] flex items-center gap-1.5">
                      <Check className="w-4 h-4 text-[#E63946] shrink-0" />
                      <span>{row.eraMakhana}</span>
                    </td>
                    <td className="py-3 px-4 sm:px-6 text-[#5A5A5A]">
                      {row.friedChips}
                    </td>
                    <td className="py-3 px-4 sm:px-6 text-[#5A5A5A] hidden md:table-cell">
                      {row.luxuryMakhana}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

        {/* Interactive "Chai Break Switcher" Calculator in High Density Bento */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F0E6D2] shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-2 text-[10px] font-bold text-[#457B9D] uppercase tracking-widest">
                <Coffee className="w-3.5 h-3.5 text-[#E63946]" />
                <span>Calculate Your Healthy Snack Switch</span>
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[#1D1D1D]">
                If you replace 1 junk snack a day with ERA ₹20 Makhana:
              </h3>
              <p className="text-xs text-[#5A5A5A]">
                Adjust daily packs for you or your family:
              </p>

              {/* Slider / Counter with High Density Pill Buttons */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {[1, 2, 3, 4].map((num) => (
                  <button
                    key={num}
                    onClick={() => setDailyPacks(num)}
                    className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      dailyPacks === num
                        ? 'bg-[#E63946] text-white shadow-xs'
                        : 'bg-[#FEF9F3] text-[#2D2D2D] border border-[#F0E6D2] hover:bg-[#F1FAEE]'
                    }`}
                  >
                    {num} Pack{num > 1 ? 's' : ''}/day
                  </button>
                ))}
                <span className="text-xs text-[#5A5A5A] font-bold pl-2">
                  (₹{dailyPacks * 20}/day)
                </span>
              </div>
            </div>

            {/* Impact Metric Cards */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="bg-[#F1FAEE] p-4 rounded-3xl border border-[#A8DADC] shadow-xs text-center">
                <span className="block text-2xl sm:text-3xl font-black text-[#1D3557]">
                  {monthlySavingsPalmOilGrams}g
                </span>
                <span className="block text-xs font-bold text-[#1D1D1D] uppercase tracking-tight mt-1">
                  Palm Oil Avoided
                </span>
                <span className="block text-[10px] text-[#457B9D] uppercase tracking-wider">
                  per month
                </span>
              </div>

              <div className="bg-[#F1FAEE] p-4 rounded-3xl border border-[#A8DADC] shadow-xs text-center">
                <span className="block text-2xl sm:text-3xl font-black text-[#E63946]">
                  +{monthlyProteinGainedGrams}g
                </span>
                <span className="block text-xs font-bold text-[#1D1D1D] uppercase tracking-tight mt-1">
                  Clean Protein
                </span>
                <span className="block text-[10px] text-[#457B9D] uppercase tracking-wider">
                  added naturally
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
