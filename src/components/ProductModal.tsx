import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  ShoppingBag, 
  Heart, 
  Check, 
  ShieldCheck, 
  Sparkles, 
  ChevronRight,
  Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ProductModal: React.FC = () => {
  const { 
    quickViewProduct, 
    setQuickViewProduct, 
    addToCart, 
    formatPrice, 
    wishlist, 
    toggleWishlist, 
    navigate 
  } = useApp();

  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);

  if (!quickViewProduct) return null;

  const isSaved = wishlist.includes(quickViewProduct.id);

  const handleAddToCart = () => {
    addToCart(quickViewProduct, quantity);
    setQuickViewProduct(null);
  };

  const handleViewFullPage = () => {
    const id = quickViewProduct.id;
    setQuickViewProduct(null);
    navigate('product-detail', id);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 bg-black/65 backdrop-blur-xs"
        />

        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="relative w-full max-w-3xl bg-[#FFF8E8] rounded-3xl border-3 border-[#222222] shadow-2xl overflow-hidden my-8 z-10 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-4 border-b-2 border-[#222222] bg-[#FAF6EE] flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold bg-[#F5C84C] text-[#222222] px-2.5 py-0.5 rounded-full border border-[#222222]">
                QUICK PEEK
              </span>
              <span className="font-serif-display text-sm font-bold text-[#222222]">
                {quickViewProduct.name}
              </span>
            </div>

            <button
              onClick={() => setQuickViewProduct(null)}
              className="p-1.5 rounded-full border-2 border-[#222222] bg-[#FFF8E8] hover:bg-[#F05A78] hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Content */}
          <div className="p-6 overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            
            {/* Gallery Column */}
            <div className="md:col-span-6 space-y-3">
              <div className="aspect-square rounded-2xl overflow-hidden border-2 border-[#222222] bg-white">
                <img
                  src={quickViewProduct.images[selectedImageIndex] || quickViewProduct.thumbnail}
                  alt={quickViewProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Thumbnails */}
              {quickViewProduct.images.length > 1 && (
                <div className="flex gap-2">
                  {quickViewProduct.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`w-14 h-14 rounded-xl border-2 overflow-hidden ${
                        selectedImageIndex === idx ? 'border-[#F05A78] scale-105' : 'border-[#222222]'
                      }`}
                    >
                      <img src={img} alt="Thumb" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info Column */}
            <div className="md:col-span-6 flex flex-col justify-between h-full space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-[#F05A78] uppercase">
                    {quickViewProduct.collection || 'Studio Drop'}
                  </span>
                  <div className="flex items-center gap-1 text-xs font-bold text-[#222222]">
                    <Star className="w-3.5 h-3.5 fill-[#F5C84C] text-[#F5C84C]" />
                    <span>{quickViewProduct.rating} ({quickViewProduct.reviewsCount} reviews)</span>
                  </div>
                </div>

                <h3 className="font-serif-display text-2xl font-black text-[#222222] mt-1">
                  {quickViewProduct.name}
                </h3>

                <p className="font-hand text-xl text-[#E94468] font-bold mt-0.5 mb-2">
                  "{quickViewProduct.tagline}"
                </p>

                <div className="font-mono text-2xl font-black text-[#222222] mb-3">
                  {formatPrice(quickViewProduct.price)}
                </div>

                <p className="text-xs text-[#555555] leading-relaxed mb-4">
                  {quickViewProduct.description}
                </p>

                {/* Specs Box */}
                <div className="bg-[#FAF6EE] p-3 rounded-xl border border-[#222222] text-xs space-y-1 text-[#444444]">
                  <div className="flex justify-between">
                    <span className="font-bold">Material:</span>
                    <span>{quickViewProduct.material}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-bold">Dimensions:</span>
                    <span>{quickViewProduct.dimensions}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-bold">Care:</span>
                    <span>{quickViewProduct.careInstructions}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-2">
                <div className="flex gap-2">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 py-3 rounded-full bg-[#F05A78] text-white font-bold text-sm border-2 border-[#222222] hover:bg-[#E94468] transition-all shadow-[2px_2px_0px_#222222] flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>ADD TO CREW</span>
                  </button>

                  <button
                    onClick={() => toggleWishlist(quickViewProduct.id)}
                    className={`p-3 rounded-full border-2 border-[#222222] transition-colors ${
                      isSaved ? 'bg-[#F05A78] text-white' : 'bg-white text-[#222222] hover:bg-[#FAF6EE]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <button
                  onClick={handleViewFullPage}
                  className="w-full py-2 text-xs font-bold text-[#222222] hover:text-[#F05A78] transition-colors text-center block"
                >
                  View Full Product Details & Story →
                </button>
              </div>

            </div>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
