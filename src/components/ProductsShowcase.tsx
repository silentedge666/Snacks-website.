import React, { useState } from 'react';
import { 
  MapPin, 
  Flame, 
  Sparkles, 
  Info, 
  Check, 
  Leaf, 
  UtensilsCrossed, 
  ShieldCheck,
  ChevronRight,
  Eye
} from 'lucide-react';
import { PRODUCT_FLAVORS } from '../data/brandData';
import { ProductFlavor } from '../types';

interface ProductsShowcaseProps {
  onFindFlavorNearYou: (flavorName: string) => void;
}

export const ProductsShowcase: React.FC<ProductsShowcaseProps> = ({ onFindFlavorNearYou }) => {
  const [selectedNutritionFlavor, setSelectedNutritionFlavor] = useState<ProductFlavor | null>(null);
  const [activeFilter, setActiveFilter] = useState<'All' | 'Mild' | 'Spicy' | 'Bestseller'>('All');

  const filteredFlavors = PRODUCT_FLAVORS.filter((flavor) => {
    if (activeFilter === 'Mild') return flavor.spiceLevel <= 1;
    if (activeFilter === 'Spicy') return flavor.spiceLevel >= 3;
    if (activeFilter === 'Bestseller') return flavor.isBestseller;
    return true;
  });

  return (
    <section id="flavours" className="py-14 sm:py-18 bg-white border-b border-[#F0E6D2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-6">
          <div className="space-y-2.5 max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 bg-[#F1FAEE] text-[#457B9D] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-[#A8DADC]">
              <div className="w-2 h-2 rounded-full bg-emerald-600"></div>
              100% Vegetarian & Slow Roasted
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1D1D1D] tracking-tight">
              Our 4 Classic <span className="text-[#E63946]">Desi Flavours</span>
            </h2>
            
            <p className="text-base sm:text-lg text-[#5A5A5A]">
              Every pack is slow-roasted and seasoned with real Indian kitchen spices. Pick your favourite crunch for just <strong className="text-[#1D1D1D] font-bold">₹20</strong>.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 self-start md:self-end">
            {(['All', 'Bestseller', 'Mild', 'Spicy'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                  activeFilter === filter
                    ? 'bg-[#E63946] text-white shadow-xs'
                    : 'bg-[#FEF9F3] text-[#2D2D2D] border border-[#F0E6D2] hover:bg-[#F1FAEE]'
                }`}
              >
                {filter === 'All' ? 'All Flavours' : filter}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredFlavors.map((flavor) => (
            <div 
              key={flavor.id}
              className="bg-[#FEF9F3] rounded-3xl border border-[#F0E6D2] p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between group hover:border-[#E63946] relative"
            >
              {/* Top Banner / Veg Mark & Price Tag */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-emerald-700 p-0.5 flex items-center justify-center rounded-xs" title="100% Vegetarian">
                    <div className="w-2 h-2 bg-emerald-700 rounded-full"></div>
                  </div>
                  {flavor.isBestseller && (
                    <span className="bg-[#FFC300]/20 text-[#B45309] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border border-[#FFC300]">
                      Bestseller
                    </span>
                  )}
                </div>

                <span className="font-black text-xl text-[#E63946] bg-white px-2.5 py-0.5 rounded-full border border-[#F0E6D2] shadow-xs">
                  ₹{flavor.packPrice}
                </span>
              </div>

              {/* Central Pack Illustration */}
              <div className={`rounded-2xl p-4 mb-4 bg-gradient-to-br ${flavor.bgGradient} border border-black/5 flex flex-col items-center justify-center text-center relative overflow-hidden group-hover:scale-[1.02] transition-transform`}>
                
                {/* Visual Makhana Pouch Shape */}
                <div className="w-32 h-40 bg-white rounded-2xl shadow-sm border-2 border-[#F0E6D2] p-2 flex flex-col justify-between my-1 relative">
                  
                  {/* Top Seal */}
                  <div className="flex items-center justify-between border-b border-dashed border-[#F0E6D2] pb-1">
                    <span className="text-[7px] font-black bg-[#E63946] text-white px-1 rounded">ERA</span>
                    <span className="text-[8px] font-black text-[#E63946]">₹20 MRP</span>
                  </div>

                  {/* Flavor Name in Mock Packet */}
                  <div className="my-auto text-center py-1">
                    <div className="w-8 h-8 mx-auto rounded-full bg-[#F1FAEE] flex items-center justify-center mb-1 border border-[#A8DADC]">
                      <Flame className="w-4 h-4 text-[#E63946]" />
                    </div>
                    <p className="font-display font-black text-xs text-[#1D1D1D] leading-tight">
                      {flavor.name}
                    </p>
                    <p className="text-[9px] text-[#5A5A5A] font-semibold">
                      {flavor.hindiName}
                    </p>
                  </div>

                  {/* Weight Badge */}
                  <div className="bg-[#FEF9F3] rounded py-0.5 text-center border border-[#F0E6D2]">
                    <span className="text-[7px] font-bold uppercase tracking-wider text-[#5A5A5A]">
                      ROASTED • {flavor.packWeight}
                    </span>
                  </div>
                </div>

                {/* Spice Meter */}
                <div className="flex items-center gap-1 mt-1 text-[10px] font-bold uppercase tracking-wider text-[#5A5A5A]">
                  <span>Spice:</span>
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <span 
                        key={lvl} 
                        className={`w-2 h-2 rounded-full mx-0.5 ${
                          lvl <= flavor.spiceLevel ? 'bg-[#E63946]' : 'bg-neutral-300'
                        }`} 
                      />
                    ))}
                  </div>
                </div>

              </div>

              {/* Title & Description */}
              <div className="space-y-1.5 mb-3 text-left">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#1D1D1D] leading-snug">
                    {flavor.name}
                  </h3>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#E63946]">
                    {flavor.hindiName}
                  </p>
                </div>

                <p className="text-xs text-[#5A5A5A] line-clamp-2 leading-relaxed">
                  {flavor.description}
                </p>

                {/* Best Pairing Callout */}
                <div className="bg-white p-2 rounded-xl text-[10px] text-[#5A5A5A] flex items-center gap-1.5 border border-[#F0E6D2]">
                  <UtensilsCrossed className="w-3.5 h-3.5 text-[#E63946] shrink-0" />
                  <span className="truncate"><strong>Best with:</strong> {flavor.bestPairing}</span>
                </div>
              </div>

              {/* Nutrition Specs Pill Strip */}
              <div className="grid grid-cols-2 gap-1.5 mb-3 text-center text-xs">
                <div className="bg-white py-1.5 px-2 rounded-xl border border-[#F0E6D2]">
                  <span className="block font-bold text-[#1D1D1D]">{flavor.nutrition.protein}</span>
                  <span className="block text-[9px] uppercase tracking-wider text-[#5A5A5A]">Protein</span>
                </div>
                <div className="bg-white py-1.5 px-2 rounded-xl border border-[#F0E6D2]">
                  <span className="block font-bold text-[#1D1D1D]">{flavor.nutrition.calories} kcal</span>
                  <span className="block text-[9px] uppercase tracking-wider text-[#5A5A5A]">Energy</span>
                </div>
              </div>

              {/* Actions: Find Near You & View Details */}
              <div className="space-y-2 pt-2 border-t border-[#F0E6D2]">
                <button
                  onClick={() => onFindFlavorNearYou(flavor.name)}
                  className="w-full flex items-center justify-center gap-2 bg-[#E63946] hover:bg-[#C12E39] text-white py-2.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-xs transition-all cursor-pointer"
                  id={`find-flavor-${flavor.id}`}
                >
                  <MapPin className="w-3.5 h-3.5 text-white" />
                  <span>Find Near You</span>
                </button>

                <button
                  onClick={() => setSelectedNutritionFlavor(flavor)}
                  className="w-full flex items-center justify-center gap-1.5 bg-white hover:bg-[#F1FAEE] text-[#1D3557] py-2 rounded-full text-xs font-bold uppercase tracking-wider border border-[#A8DADC] transition-colors cursor-pointer"
                >
                  <Info className="w-3.5 h-3.5 text-[#457B9D]" />
                  <span>Nutrition & Facts</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Offline Buying Assurance Footer Note */}
        <div className="mt-10 text-center bg-[#F1FAEE] rounded-3xl p-4 sm:p-5 border border-[#A8DADC] max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 text-xs text-[#1D3557]">
          <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#E63946]">
            <ShieldCheck className="w-4 h-4 text-[#E63946]" />
            Pure Offline Availability:
          </span>
          <span>
            ERA Snacks is distributed across local grocery and general stores so you never have to wait for deliveries.
          </span>
        </div>

      </div>

      {/* Nutrition & Ingredients Modal in High Density Theme */}
      {selectedNutritionFlavor && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FEF9F3] rounded-3xl max-w-md w-full p-6 sm:p-7 border border-[#F0E6D2] shadow-2xl relative animate-in fade-in zoom-in-95 text-left">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#F0E6D2]">
              <div>
                <span className="text-[10px] font-bold text-[#E63946] uppercase tracking-widest">
                  Nutritional Transparency
                </span>
                <h3 className="font-display font-bold text-xl text-[#1D1D1D]">
                  {selectedNutritionFlavor.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedNutritionFlavor(null)}
                className="w-8 h-8 rounded-full bg-white border border-[#F0E6D2] hover:bg-[#F1FAEE] flex items-center justify-center text-[#1D1D1D] font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Nutrition Facts Table */}
            <div className="py-4 space-y-3">
              <div className="bg-white p-4 rounded-2xl border border-[#F0E6D2]">
                <h4 className="font-bold text-[10px] text-[#457B9D] uppercase tracking-widest mb-2">
                  Nutrition per 25g (1 Packet = ₹20)
                </h4>
                <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
                  <div className="flex justify-between border-b border-[#F0E6D2] pb-1">
                    <span className="text-[#5A5A5A]">Energy:</span>
                    <strong className="text-[#1D1D1D]">{selectedNutritionFlavor.nutrition.calories} kcal</strong>
                  </div>
                  <div className="flex justify-between border-b border-[#F0E6D2] pb-1">
                    <span className="text-[#5A5A5A]">Protein:</span>
                    <strong className="text-[#1D1D1D]">{selectedNutritionFlavor.nutrition.protein}</strong>
                  </div>
                  <div className="flex justify-between border-b border-[#F0E6D2] pb-1">
                    <span className="text-[#5A5A5A]">Carbohydrates:</span>
                    <strong className="text-[#1D1D1D]">{selectedNutritionFlavor.nutrition.carbs}</strong>
                  </div>
                  <div className="flex justify-between border-b border-[#F0E6D2] pb-1">
                    <span className="text-[#5A5A5A]">Dietary Fiber:</span>
                    <strong className="text-[#1D1D1D]">{selectedNutritionFlavor.nutrition.fiber}</strong>
                  </div>
                  <div className="flex justify-between border-b border-[#F0E6D2] pb-1">
                    <span className="text-[#5A5A5A]">Total Fat:</span>
                    <strong className="text-[#1D1D1D]">{selectedNutritionFlavor.nutrition.fat}</strong>
                  </div>
                  <div className="flex justify-between border-b border-[#F0E6D2] pb-1">
                    <span className="text-[#5A5A5A]">Calcium:</span>
                    <strong className="text-[#1D1D1D]">{selectedNutritionFlavor.nutrition.calcium}</strong>
                  </div>
                  <div className="flex justify-between border-b border-[#F0E6D2] pb-1 col-span-2">
                    <span className="text-[#5A5A5A]">Trans Fat / Cholesterol:</span>
                    <strong className="text-emerald-700">0g / 0mg (Zero)</strong>
                  </div>
                </div>
              </div>

              {/* Key Ingredients */}
              <div>
                <h4 className="font-bold text-[10px] text-[#1D1D1D] uppercase tracking-widest mb-1.5">
                  Kitchen Ingredients List
                </h4>
                <ul className="text-xs text-[#5A5A5A] space-y-1 bg-white p-3 rounded-2xl border border-[#F0E6D2]">
                  {selectedNutritionFlavor.keyIngredients.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#E63946] font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Footer CTA */}
            <div className="pt-2 border-t border-[#F0E6D2]">
              <button
                onClick={() => {
                  const flavorName = selectedNutritionFlavor.name;
                  setSelectedNutritionFlavor(null);
                  onFindFlavorNearYou(flavorName);
                }}
                className="w-full bg-[#E63946] hover:bg-[#C12E39] text-white py-3 rounded-full text-xs font-bold uppercase tracking-widest text-center shadow-xs cursor-pointer"
              >
                Find {selectedNutritionFlavor.name} at Nearby Store
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
