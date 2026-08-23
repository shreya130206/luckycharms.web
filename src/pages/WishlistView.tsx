import React from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/mockData';
import { ProductCard } from '../components/ProductCard';
import { Sparkles, Heart, ArrowRight } from 'lucide-react';

export const WishlistView: React.FC = () => {
  const { wishlist, navigate } = useApp();
  const savedProducts = PRODUCTS.filter(p => wishlist.includes(p.id));

  return (
    <div className="py-12 md:py-20 bg-[#FAF6EE] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#F05A78] text-white font-mono text-xs font-bold mb-3 border border-[#222222] sticker-shadow">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>YOUR SAVED CLAY FAVOURITES</span>
          </div>
          <h1 className="font-serif-display text-4xl sm:text-6xl font-black text-[#222222] tracking-tight">
            SAVED OBJECTS ({savedProducts.length})
          </h1>
          <p className="font-hand text-2xl text-[#E94468] font-bold mt-1">
            "Keep an eye on these before someone else adopts them."
          </p>
        </div>

        {savedProducts.length === 0 ? (
          <div className="text-center py-20 bg-[#FFF8E8] rounded-3xl border-3 border-[#222222] p-8 max-w-lg mx-auto shadow-[4px_4px_0px_#222222]">
            <div className="text-5xl mb-4">💔</div>
            <h3 className="font-serif-display text-2xl font-bold text-[#222222]">
              No ceramics saved yet!
            </h3>
            <p className="font-hand text-lg text-[#666666] mt-1 mb-6">
              "Click the little heart icon on any mug or vase to keep track of it."
            </p>
            <button
              onClick={() => navigate('shop')}
              className="px-6 py-3 rounded-full bg-[#F05A78] text-white font-bold text-xs border-2 border-[#222222] shadow-[2px_2px_0px_#222222]"
            >
              EXPLORE CERAMICS →
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {savedProducts.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                shapeVariant={((idx % 4) + 1) as 1 | 2 | 3 | 4}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
