import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS, WORKSHOPS, JOURNAL_ARTICLES } from '../data/mockData';
import { Search, X, Sparkles, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, navigate, formatPrice } = useApp();
  const [query, setQuery] = useState('');

  const quickSearchTags = [
    'Moody Mug',
    'Vases',
    'Pink Things',
    'Workshops',
    'Under ₹2000',
    'Candle Holders',
    'Beginner Class'
  ];

  const filteredProducts = PRODUCTS.filter(p => {
    if (!query) return false;
    const q = query.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      (q.includes('pink') && p.color.toLowerCase().includes('f05a78')) ||
      (q.includes('2000') && p.price < 2000)
    );
  });

  const filteredWorkshops = WORKSHOPS.filter(w => {
    if (!query) return false;
    const q = query.toLowerCase();
    return (
      w.name.toLowerCase().includes(q) ||
      w.description.toLowerCase().includes(q) ||
      w.difficulty.toLowerCase().includes(q)
    );
  });

  const handleSelectProduct = (productId: string) => {
    setIsSearchOpen(false);
    navigate('product-detail', productId);
  };

  const handleSelectWorkshop = (workshopId: string) => {
    setIsSearchOpen(false);
    navigate('workshop-detail', workshopId);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-20 flex justify-center items-start">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSearchOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -20 }}
            className="relative w-full max-w-2xl bg-[#FFF8E8] rounded-3xl border-3 border-[#222222] shadow-2xl overflow-hidden z-10"
          >
            {/* Search Input Bar */}
            <div className="p-4 sm:p-6 border-b-2 border-[#222222] bg-[#FAF6EE] flex items-center gap-3">
              <Search className="w-6 h-6 text-[#F05A78] flex-shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Looking for something weird? (e.g. mug, vase, pink, workshop)..."
                className="w-full bg-transparent text-base sm:text-lg font-bold text-[#222222] placeholder-[#888888] focus:outline-none"
              />
              <button
                onClick={() => setIsSearchOpen(false)}
                className="p-1.5 rounded-full border border-[#222222] hover:bg-[#F05A78] hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Suggestion Chips */}
            <div className="p-4 sm:px-6 bg-[#FFF8E8] border-b border-[#222222]/15 flex items-center gap-2 overflow-x-auto scrollbar-none">
              <span className="text-[10px] font-mono font-bold text-[#777777] uppercase whitespace-nowrap">
                POPULAR SEARCHES:
              </span>
              {quickSearchTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="px-3 py-1 rounded-full text-xs font-bold bg-white border border-[#222222] hover:bg-[#F5C84C] whitespace-nowrap transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Results Area */}
            <div className="p-4 sm:p-6 max-h-[60vh] overflow-y-auto">
              {!query ? (
                <div className="text-center py-10 text-[#666666] space-y-2">
                  <div className="text-4xl">🔍</div>
                  <p className="font-serif-display text-lg font-bold text-[#222222]">
                    Search through our ceramic universe
                  </p>
                  <p className="font-hand text-base">
                    Try searching for "mug", "pink", "workshop", or "sculpture"
                  </p>
                </div>
              ) : filteredProducts.length === 0 && filteredWorkshops.length === 0 ? (
                <div className="text-center py-10 text-[#666666] space-y-2">
                  <div className="text-4xl">🙃</div>
                  <p className="font-serif-display text-lg font-bold text-[#222222]">
                    No weird things found for "{query}"
                  </p>
                  <p className="font-hand text-base">
                    Try checking your spelling or explore the catalog directly.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Matching Products */}
                  {filteredProducts.length > 0 && (
                    <div>
                      <span className="text-xs font-mono font-bold uppercase text-[#F05A78] block mb-3">
                        CERAMIC OBJECTS ({filteredProducts.length})
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {filteredProducts.map((p) => (
                          <div
                            key={p.id}
                            onClick={() => handleSelectProduct(p.id)}
                            className="p-3 rounded-2xl border-2 border-[#222222] bg-[#FAF6EE] hover:bg-white hover:border-[#F05A78] cursor-pointer transition-all flex gap-3 items-center"
                          >
                            <img
                              src={p.thumbnail}
                              alt={p.name}
                              className="w-14 h-14 rounded-xl object-cover border border-[#222222]"
                            />
                            <div className="min-w-0 flex-1">
                              <h4 className="font-serif-display text-sm font-bold text-[#222222] truncate">
                                {p.name}
                              </h4>
                              <p className="font-mono text-xs text-[#F05A78] font-bold">
                                {formatPrice(p.price)}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Matching Workshops */}
                  {filteredWorkshops.length > 0 && (
                    <div>
                      <span className="text-xs font-mono font-bold uppercase text-[#78C9D9] block mb-3">
                        POTTERY WORKSHOPS ({filteredWorkshops.length})
                      </span>
                      <div className="space-y-2">
                        {filteredWorkshops.map((w) => (
                          <div
                            key={w.id}
                            onClick={() => handleSelectWorkshop(w.id)}
                            className="p-3 rounded-2xl border-2 border-[#222222] bg-[#FAF6EE] hover:bg-white hover:border-[#78C9D9] cursor-pointer transition-all flex justify-between items-center"
                          >
                            <div>
                              <h4 className="font-serif-display text-sm font-bold text-[#222222]">
                                {w.name}
                              </h4>
                              <p className="text-xs text-[#666666] font-mono">
                                {w.duration} • {w.difficulty}
                              </p>
                            </div>
                            <span className="font-mono text-xs font-bold text-[#222222]">
                              {formatPrice(w.price)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
