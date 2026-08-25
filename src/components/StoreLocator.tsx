import React, { useState, useMemo } from 'react';
import { 
  MapPin, 
  Search, 
  Phone, 
  Clock, 
  Navigation, 
  Store, 
  Filter, 
  CheckCircle2, 
  AlertCircle,
  ExternalLink,
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { DEMO_STORES, INDIAN_CITIES } from '../data/brandData';
import { StoreLocation } from '../types';

interface StoreLocatorProps {
  selectedFlavorFilter?: string;
  onOpenStoreSuggest: () => void;
}

export const StoreLocator: React.FC<StoreLocatorProps> = ({ 
  selectedFlavorFilter, 
  onOpenStoreSuggest 
}) => {
  const [selectedCity, setSelectedCity] = useState<string>('All Cities');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [flavorFilter, setFlavorFilter] = useState<string>(selectedFlavorFilter || 'All Flavours');

  // Sync if prop changes
  React.useEffect(() => {
    if (selectedFlavorFilter) {
      setFlavorFilter(selectedFlavorFilter);
    }
  }, [selectedFlavorFilter]);

  const filteredStores = useMemo(() => {
    return DEMO_STORES.filter((store) => {
      // City filter
      if (selectedCity !== 'All Cities' && store.city !== selectedCity) {
        return false;
      }

      // Store type filter
      if (selectedType !== 'All' && store.type !== selectedType) {
        return false;
      }

      // Flavour filter
      if (flavorFilter !== 'All Flavours') {
        const hasFlavor = store.availableFlavors.some((f) => 
          f.toLowerCase().includes(flavorFilter.toLowerCase()) || f.includes('All Flavours')
        );
        if (!hasFlavor) return false;
      }

      // Search query (pincode, address, name, landmark)
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = store.name.toLowerCase().includes(q);
        const matchesAddress = store.address.toLowerCase().includes(q);
        const matchesPincode = store.pincode.includes(q);
        const matchesLandmark = store.landmark.toLowerCase().includes(q);
        const matchesCity = store.city.toLowerCase().includes(q);
        return matchesName || matchesAddress || matchesPincode || matchesLandmark || matchesCity;
      }

      return true;
    });
  }, [selectedCity, selectedType, flavorFilter, searchQuery]);

  const storeTypes = ['All', 'Kirana', 'Supermarket', 'Medical Store', 'College Canteen', 'Metro / Transit'];

  return (
    <section id="store-locator" className="py-14 sm:py-18 bg-[#FEF9F3] border-b border-[#F0E6D2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-2.5">
          <div className="inline-flex items-center gap-2 bg-[#F1FAEE] text-[#457B9D] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-[#A8DADC]">
            <MapPin className="w-3.5 h-3.5 text-[#E63946]" />
            Retail Network & Store Finder
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1D1D1D] tracking-tight">
            Where to Buy <span className="text-[#E63946]">ERA Snacks</span>
          </h2>
          
          <p className="text-base sm:text-lg text-[#5A5A5A]">
            Grab your fresh ₹20 Makhana pack at your nearest grocery store, college canteen, or daily provision shop.
          </p>
        </div>

        {/* Filter Controls Bar in High Density Styling */}
        <div className="bg-white rounded-3xl p-5 sm:p-7 border border-[#F0E6D2] shadow-xs mb-8 space-y-4">
          
          {/* Row 1: Search and City Filter */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
            
            {/* Search Input (Pincode, locality, store name) */}
            <div className="md:col-span-6 relative">
              <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1.5 text-left">
                Search by Area, Pincode or Store Name:
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#5A5A5A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="e.g. 110017, Malviya Nagar, Andheri, Kothrud..."
                  className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl pl-10 pr-4 py-2.5 text-xs text-[#1D1D1D] placeholder:text-[#5A5A5A]/60 focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white transition-all font-medium"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-neutral-400 hover:text-neutral-700 bg-neutral-200 hover:bg-neutral-300 w-5 h-5 rounded-full flex items-center justify-center cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* City Selector */}
            <div className="md:col-span-3">
              <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1.5 text-left">
                Select City:
              </label>
              <div className="relative">
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2.5 text-xs text-[#1D1D1D] font-bold focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white appearance-none cursor-pointer"
                >
                  {INDIAN_CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-[#5A5A5A] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Flavour Stock Preference */}
            <div className="md:col-span-3">
              <label className="block text-[10px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1.5 text-left">
                Filter by Flavour:
              </label>
              <div className="relative">
                <select
                  value={flavorFilter}
                  onChange={(e) => setFlavorFilter(e.target.value)}
                  className="w-full bg-[#FEF9F3] border border-[#F0E6D2] rounded-2xl px-3.5 py-2.5 text-xs text-[#1D1D1D] font-bold focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white appearance-none cursor-pointer"
                >
                  <option value="All Flavours">All Flavours Available</option>
                  <option value="Desi Masala Magic">Desi Masala Magic</option>
                  <option value="Himalayan Pink Salt">Himalayan Pink Salt</option>
                  <option value="Chatpata Pudina">Chatpata Pudina</option>
                  <option value="Tangy Tomato">Tangy Tomato</option>
                </select>
                <ChevronDown className="w-4 h-4 text-[#5A5A5A] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

          </div>

          {/* Row 2: Store Types Pills */}
          <div className="pt-3 border-t border-[#F0E6D2] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#5A5A5A] mr-1 flex items-center gap-1">
                <Filter className="w-3 h-3 text-[#E63946]" /> Store Type:
              </span>
              {storeTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    selectedType === type
                      ? 'bg-[#1D3557] text-white shadow-xs'
                      : 'bg-[#FEF9F3] text-[#2D2D2D] hover:bg-[#F1FAEE] border border-[#F0E6D2]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            {/* Results counter and clear filters */}
            <div className="flex items-center gap-3 text-xs font-bold text-[#457B9D]">
              <span className="uppercase tracking-tight">Showing {filteredStores.length} Retail Locations</span>
              {(selectedCity !== 'All Cities' || searchQuery || selectedType !== 'All' || flavorFilter !== 'All Flavours') && (
                <button
                  onClick={() => {
                    setSelectedCity('All Cities');
                    setSearchQuery('');
                    setSelectedType('All');
                    setFlavorFilter('All Flavours');
                  }}
                  className="text-[#E63946] hover:underline cursor-pointer uppercase tracking-tight"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>

        </div>

        {/* Store Results Bento Grid */}
        {filteredStores.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredStores.map((store) => (
              <div
                key={store.id}
                className="bg-white rounded-3xl p-5 border border-[#F0E6D2] shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between group hover:border-[#E63946] text-left"
              >
                {/* Store Header */}
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <span className="inline-block bg-[#F1FAEE] text-[#457B9D] text-[9px] font-bold px-2 py-0.5 rounded-full border border-[#A8DADC] uppercase tracking-widest mb-1.5">
                        {store.type}
                      </span>
                      <h3 className="font-display font-bold text-base text-[#1D1D1D] leading-snug group-hover:text-[#E63946] transition-colors">
                        {store.name}
                      </h3>
                      {store.ownerName && (
                        <p className="text-[11px] text-[#5A5A5A] font-semibold">
                          Proprietor: {store.ownerName}
                        </p>
                      )}
                    </div>

                    <span className="shrink-0 bg-emerald-50 text-emerald-800 text-[10px] font-black px-2 py-0.5 rounded-full border border-emerald-200">
                      ₹20 Ready
                    </span>
                  </div>

                  {/* Address & Landmark */}
                  <div className="space-y-1.5 text-xs text-[#5A5A5A] my-3">
                    <p className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#E63946] shrink-0 mt-0.5" />
                      <span>
                        {store.address}
                        <br />
                        <strong className="text-[#1D1D1D] font-semibold">Landmark: {store.landmark}</strong>
                      </span>
                    </p>

                    <div className="flex items-center gap-4 text-[#5A5A5A] pt-1">
                      <span className="font-bold text-[#1D1D1D]">{store.city} – {store.pincode}</span>
                    </div>

                    <p className="flex items-center gap-2 text-[#5A5A5A] pt-0.5">
                      <Clock className="w-3.5 h-3.5 text-[#457B9D] shrink-0" />
                      <span>{store.timing}</span>
                    </p>
                  </div>

                  {/* Available Flavours Strip */}
                  <div className="bg-[#FEF9F3] p-2.5 rounded-2xl border border-[#F0E6D2] my-3">
                    <p className="text-[9px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-1">
                      In Stock at Counter:
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {store.availableFlavors.map((flv, idx) => (
                        <span
                          key={idx}
                          className="bg-white text-[#2D2D2D] text-[9px] font-bold px-2 py-0.5 rounded-full border border-[#F0E6D2]"
                        >
                          {flv}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Action Buttons: Call & Maps */}
                <div className="pt-3 border-t border-[#F0E6D2] grid grid-cols-2 gap-2">
                  <a
                    href={`tel:${store.phone}`}
                    className="flex items-center justify-center gap-1.5 bg-[#FEF9F3] hover:bg-[#F1FAEE] text-[#1D3557] py-2 px-3 rounded-full text-xs font-bold uppercase tracking-wider border border-[#F0E6D2] transition-colors"
                  >
                    <Phone className="w-3 h-3 text-[#457B9D]" />
                    <span>Call Store</span>
                  </a>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.name + ' ' + store.googleMapsQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 bg-[#E63946] hover:bg-[#C12E39] text-white py-2 px-3 rounded-full text-xs font-bold uppercase tracking-widest shadow-xs transition-colors"
                  >
                    <Navigation className="w-3 h-3 text-white" />
                    <span>Directions</span>
                  </a>
                </div>

              </div>
            ))}
          </div>
        ) : (
          /* Empty Search State */
          <div className="bg-white rounded-3xl p-10 border border-dashed border-[#F0E6D2] text-center max-w-xl mx-auto space-y-4">
            <div className="w-12 h-12 bg-[#F1FAEE] text-[#1D3557] rounded-full flex items-center justify-center mx-auto border border-[#A8DADC]">
              <Store className="w-6 h-6 text-[#E63946]" />
            </div>
            <h3 className="font-display font-bold text-xl text-[#1D1D1D]">
              No Retailers found matching your search
            </h3>
            <p className="text-xs text-[#5A5A5A]">
              We are expanding to 10,000+ Kiranas every month. Tell us your favourite local shop, and our distributor will stock ERA Snacks there!
            </p>
            <button
              onClick={onOpenStoreSuggest}
              className="inline-flex items-center gap-2 bg-[#E63946] hover:bg-[#C12E39] text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all shadow-xs cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-white" />
              <span>Suggest Your Local Kirana Store</span>
            </button>
          </div>
        )}

        {/* Bottom Banner: Kirana Store Suggestion CTA */}
        <div className="mt-10 bg-[#1D3557] rounded-3xl p-6 sm:p-8 border border-[#1D3557] text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="font-display font-bold text-lg sm:text-xl text-white">
              Don't see ERA Snacks at your neighbourhood corner shop?
            </h3>
            <p className="text-xs text-white/80">
              Give us the shop name or area, and we will dispatch our regional distributor team with fresh stock.
            </p>
          </div>

          <button
            onClick={onOpenStoreSuggest}
            className="shrink-0 flex items-center gap-2 bg-[#E63946] hover:bg-[#C12E39] text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest shadow-xs transition-all cursor-pointer"
            id="suggest-store-banner-btn"
          >
            <Store className="w-4 h-4 text-white" />
            <span>Request Stock in Your Area</span>
          </button>
        </div>

      </div>
    </section>
  );
};
