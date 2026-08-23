import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/mockData';
import { ProductCard } from '../components/ProductCard';
import { ProductCategory } from '../types';
import { Sparkles, SlidersHorizontal, ArrowUpDown, RefreshCcw, Heart, Coffee } from 'lucide-react';

export const ShopView: React.FC = () => {
  const { selectedCategory, setSelectedCategory } = useApp();

  const [selectedColor, setSelectedColor] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc' | 'popular'>('popular');
  const [maxPrice, setMaxPrice] = useState<number>(3500);

  const categories: { id: ProductCategory; label: string; icon: string; desc: string }[] = [
    { id: 'all', label: 'All Ceramics', icon: '✦', desc: 'Handmade in small batches, glazed by hand.' },
    { id: 'mugs', label: 'Mugs', icon: '☕️', desc: 'For coffee, chai, hot chocolate and everything in between.' },
    { id: 'bowls', label: 'Bowls', icon: '🥣', desc: 'For cereal, snacks, pasta and midnight cravings.' },
    { id: 'plates', label: 'Plates', icon: '🍽️', desc: 'Because even toast deserves a nice plate.' },
    { id: 'vases', label: 'Vases', icon: '🌸', desc: 'For flowers, branches or simply looking pretty on a shelf.' },
    { id: 'planters', label: 'Planters', icon: '🪴', desc: 'A happy home for your green little friends.' },
    { id: 'oddities', label: 'Oddities', icon: '🍀', desc: 'Tiny ceramic creatures, trinkets and wonderfully unnecessary things.' },
    { id: 'new-in', label: 'New In', icon: '✨', desc: 'Fresh out of the studio kiln this week.' },
  ];

  const colors = [
    { name: 'All', hex: 'all' },
    { name: 'Pink', hex: '#FA7B93' },
    { name: 'Peach', hex: '#FFB085' },
    { name: 'Butter Yellow', hex: '#F9D342' },
    { name: 'Sage Green', hex: '#7BC88F' },
    { name: 'Chartreuse', hex: '#D2C93A' },
  ];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (selectedCategory !== 'all') {
        if (selectedCategory === 'new-in') {
          if (!product.isNew) return false;
        } else if (product.category !== selectedCategory) {
          return false;
        }
      }
      if (selectedColor !== 'all' && product.color !== selectedColor) return false;
      if (product.price > maxPrice) return false;
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return b.rating - a.rating;
    });
  }, [selectedCategory, selectedColor, maxPrice, sortBy]);

  const activeCategoryObj = categories.find(c => c.id === selectedCategory) || categories[0];

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedColor('all');
    setMaxPrice(3500);
    setSortBy('popular');
  };

  return (
    <div className="py-12 md:py-20 bg-[#FFF7F6] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#F9D342] text-[#3D2B28] font-mono text-xs font-bold mb-3 border border-[#3D2B28] shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#FA7B93]" />
            <span>LUCKY CHARM CERAMIC SHOP</span>
          </div>
          <h1 className="font-serif-display text-4xl sm:text-6xl font-black text-[#3D2B28] tracking-tight">
            LITTLE THINGS. BIG CHARM.
          </h1>
          <p className="font-hand text-2xl sm:text-3xl text-[#FA7B93] font-bold mt-2">
            "Meet our collection of handmade ceramics — created slowly & finished by hand."
          </p>
        </div>

        {/* Category Navigation Pills */}
        <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold border-2 border-[#3D2B28] whitespace-nowrap transition-all flex items-center gap-1.5 ${
                selectedCategory === cat.id
                  ? 'bg-[#FA7B93] text-white shadow-[3px_3px_0px_#3D2B28]'
                  : 'bg-[#FFFBF8] text-[#3D2B28] hover:bg-[#FFB085]/20'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Category Description Banner */}
        <div className="bg-[#FFFBF8] p-4 rounded-2xl border-2 border-[#3D2B28] shadow-[2px_2px_0px_#3D2B28] mb-8 text-center max-w-xl mx-auto flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-[#6D534E]">
          <span>{activeCategoryObj.icon}</span>
          <span>{activeCategoryObj.desc}</span>
        </div>

        {/* Filter and Sorting Toolbar */}
        <div className="bg-[#FFFBF8] p-5 rounded-3xl border-2 border-[#3D2B28] shadow-[4px_4px_0px_#3D2B28] mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          {/* Left: Color Pills & Price Slider */}
          <div className="flex flex-wrap items-center gap-6">
            {/* Color Filter */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-[#8C6D66] uppercase">GLAZE TONE:</span>
              <div className="flex items-center gap-1.5">
                {colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.hex)}
                    className={`w-6 h-6 rounded-full border-2 border-[#3D2B28] transition-transform ${
                      selectedColor === color.hex ? 'scale-125 ring-2 ring-[#FA7B93]' : 'hover:scale-110'
                    }`}
                    style={{ backgroundColor: color.hex === 'all' ? '#FFFBF8' : color.hex }}
                    title={color.name}
                  >
                    {color.hex === 'all' && <span className="text-[10px] font-bold text-[#3D2B28]">✦</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-bold text-[#8C6D66] uppercase">MAX:</span>
              <input
                type="range"
                min="500"
                max="4000"
                step="100"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-28 accent-[#FA7B93] cursor-pointer"
              />
              <span className="text-xs font-mono font-bold text-[#3D2B28]">₹{maxPrice}</span>
            </div>
          </div>

          {/* Right: Sort & Reset */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-[#3D2B28]">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#FA7B93]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-xs font-bold text-[#3D2B28] focus:outline-hidden cursor-pointer"
              >
                <option value="popular">Most Loved</option>
                <option value="newest">Fresh From Kiln</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            {(selectedCategory !== 'all' || selectedColor !== 'all' || maxPrice < 3500 || sortBy !== 'popular') && (
              <button
                onClick={handleResetFilters}
                className="p-2 rounded-full bg-[#FFEAE5] border border-[#3D2B28] text-[#FA7B93] hover:bg-[#FA7B93] hover:text-white transition-colors"
                title="Reset filters"
              >
                <RefreshCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {filteredProducts.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                shapeVariant={((idx % 4) + 1) as 1 | 2 | 3 | 4}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-[#FFFBF8] rounded-3xl border-2 border-[#3D2B28] shadow-[4px_4px_0px_#3D2B28] p-8">
            <div className="text-4xl mb-3">🍀</div>
            <h3 className="font-serif-display text-2xl font-black text-[#3D2B28]">No ceramics matched your filter</h3>
            <p className="text-sm text-[#7A635E] mt-1 mb-5">Try relaxing your glaze color or price settings to discover more pieces.</p>
            <button
              onClick={handleResetFilters}
              className="px-6 py-2.5 rounded-full bg-[#FA7B93] text-white font-bold text-xs border-2 border-[#3D2B28] shadow-[2px_2px_0px_#3D2B28]"
            >
              SHOW ALL CERAMICS
            </button>
          </div>
        )}

        {/* Bottom Small Guarantees */}
        <div className="mt-16 pt-10 border-t border-[#3D2B28]/15 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div className="bg-[#FFFBF8] p-5 rounded-2xl border-2 border-[#3D2B28] shadow-xs">
            <div className="text-2xl mb-1">🏺</div>
            <h4 className="font-serif-display text-base font-black text-[#3D2B28]">Handmade in Small Batches</h4>
            <p className="text-xs text-[#7A635E] mt-1">Shaped, trimmed, and glazed in our Indiranagar studio.</p>
          </div>
          <div className="bg-[#FFFBF8] p-5 rounded-2xl border-2 border-[#3D2B28] shadow-xs">
            <div className="text-2xl mb-1">🧼</div>
            <h4 className="font-serif-display text-base font-black text-[#3D2B28]">Food & Dishwasher Safe</h4>
            <p className="text-xs text-[#7A635E] mt-1">High-fired to Cone 6 for everyday durability and hot brews.</p>
          </div>
          <div className="bg-[#FFFBF8] p-5 rounded-2xl border-2 border-[#3D2B28] shadow-xs">
            <div className="text-2xl mb-1">📦</div>
            <h4 className="font-serif-display text-base font-black text-[#3D2B28]">100% Safe Transit Guarantee</h4>
            <p className="text-xs text-[#7A635E] mt-1">Plastic-free honeycomb wrap. Free replacement if anything chips.</p>
          </div>
        </div>

      </div>
    </div>
  );
};
