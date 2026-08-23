import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/mockData';
import { ProductCard } from './ProductCard';
import { Sparkles, ArrowRight, Heart } from 'lucide-react';
import { ProductCategory } from '../types';

export const ShopWeirdStuff: React.FC = () => {
  const { navigate } = useApp();
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');

  const categories: { id: ProductCategory; label: string; icon: string }[] = [
    { id: 'all', label: 'All Favourites', icon: '♡' },
    { id: 'mugs', label: 'Mugs', icon: '☕️' },
    { id: 'bowls', label: 'Bowls', icon: '🥣' },
    { id: 'vases', label: 'Vases', icon: '🌸' },
    { id: 'plates', label: 'Plates', icon: '🍽️' },
    { id: 'planters', label: 'Planters', icon: '🪴' },
    { id: 'oddities', label: 'Oddities', icon: '🍀' },
  ];

  const filteredProducts = activeCategory === 'all' 
    ? PRODUCTS.slice(0, 6) 
    : PRODUCTS.filter(p => p.category === activeCategory).slice(0, 6);

  return (
    <section className="py-16 md:py-24 bg-[#FFF7F6] border-b-2 border-[#3D2B28]/15 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFAAA6] text-white font-mono text-xs font-bold mb-3 border border-[#3D2B28] shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#F9D342]" />
              <span>STUDIO BESTSELLERS</span>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-5xl md:text-6xl font-black text-[#3D2B28] tracking-tight flex items-center gap-3">
              <span>THE LUCKY FAVOURITES</span>
              <span className="text-[#FA7B93] text-3xl sm:text-4xl animate-pulse">♡</span>
            </h2>
            <p className="font-hand text-xl sm:text-2xl text-[#FA7B93] font-bold mt-1">
              "The pieces everyone keeps coming back for."
            </p>
          </div>

          <button
            onClick={() => navigate('shop')}
            className="self-start md:self-auto px-6 py-3 rounded-full bg-[#FFFBF8] text-[#3D2B28] font-bold text-xs sm:text-sm border-2 border-[#3D2B28] hover:bg-[#F9D342] transition-all shadow-[3px_3px_0px_#3D2B28] flex items-center gap-2 group"
          >
            <span>SHOP THE FAVOURITES</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Category Pills Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border-2 border-[#3D2B28] whitespace-nowrap transition-all flex items-center gap-1.5 ${
                activeCategory === cat.id
                  ? 'bg-[#FA7B93] text-white shadow-[3px_3px_0px_#3D2B28]'
                  : 'bg-[#FFFBF8] text-[#3D2B28] hover:bg-[#FFB085]/20 hover:text-[#FA7B93]'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProducts.map((product, idx) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              shapeVariant={((idx % 4) + 1) as 1 | 2 | 3 | 4}
            />
          ))}
        </div>

        {/* Bottom Microcopy callout */}
        <div className="mt-14 bg-[#FFFBF8] text-[#3D2B28] p-6 sm:p-8 rounded-3xl border-2 border-[#3D2B28] shadow-[5px_5px_0px_#3D2B28] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#7BC88F] border-2 border-[#3D2B28] flex items-center justify-center text-2xl font-bold text-white shadow-[2px_2px_0px_#3D2B28]">
              🍀
            </div>
            <div>
              <h4 className="font-serif-display text-xl font-black text-[#3D2B28]">
                Small Batches, Huge Personality
              </h4>
              <p className="text-xs sm:text-sm text-[#5A433E]">
                Every piece is shaped and finished by human hands. If something catches your eye, don't wait too long.
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate('shop')}
            className="px-6 py-3 rounded-full bg-[#FA7B93] text-white font-bold text-xs sm:text-sm border-2 border-[#3D2B28] hover:bg-[#F88D9E] transition-all whitespace-nowrap shadow-[3px_3px_0px_#3D2B28]"
          >
            SEE WHAT'S NEW →
          </button>
        </div>

      </div>
    </section>
  );
};
