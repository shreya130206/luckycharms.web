import React, { useState } from 'react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Heart, Eye, Sparkles } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  shapeVariant?: 1 | 2 | 3 | 4;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, shapeVariant = 1 }) => {
  const { 
    addToCart, 
    formatPrice, 
    wishlist, 
    toggleWishlist, 
    navigate,
    setQuickViewProduct 
  } = useApp();
  
  const [isHovered, setIsHovered] = useState(false);
  const isSaved = wishlist.includes(product.id);

  const getShapeClass = () => {
    switch (shapeVariant) {
      case 1:
        return 'rounded-[28px_14px_32px_16px]';
      case 2:
        return 'rounded-[16px_32px_16px_28px]';
      case 3:
        return 'rounded-[32px_18px_24px_36px]';
      case 4:
        return 'rounded-[20px_28px_36px_14px]';
      default:
        return 'rounded-2xl';
    }
  };

  return (
    <div 
      className={`group relative p-4 sm:p-5 bg-[#FFFBF8] border-2 border-[#3D2B28] ${getShapeClass()} shadow-[3px_3px_0px_#3D2B28] hover:shadow-[6px_6px_0px_#FA7B93] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Badges & Wishlist */}
      <div className="flex items-center justify-between gap-2 mb-3 relative z-10">
        {product.badge ? (
          <span className={`text-[10px] sm:text-xs font-black tracking-wider uppercase px-2.5 py-0.5 rounded-full border border-[#3D2B28] ${
            product.badge === 'STUDIO FAVOURITE' 
              ? 'bg-[#FFAAA6] text-[#3D2B28]' 
              : product.badge === 'ONE OF ONE'
              ? 'bg-[#FFB085] text-white'
              : product.badge === 'LIMITED'
              ? 'bg-[#F9D342] text-[#3D2B28]'
              : 'bg-[#D2C93A] text-white'
          }`}>
            {product.badge}
          </span>
        ) : (
          <span className="text-[10px] font-mono text-[#8C6D66] uppercase">
            {product.moodTag || 'Handmade'}
          </span>
        )}

        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`p-2 rounded-full border border-[#3D2B28] transition-colors ${
            isSaved 
              ? 'bg-[#FA7B93] text-white' 
              : 'bg-white text-[#3D2B28] hover:bg-[#FFAAA6] hover:text-white'
          }`}
          aria-label="Save to wishlist"
        >
          <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Image Container with Soft Pastel Tint & Hover Swap */}
      <div 
        onClick={() => navigate('product-detail', product.id)}
        className="cursor-pointer relative overflow-hidden aspect-square bg-[#FFEAE5] rounded-[20px_12px_24px_12px] border border-[#3D2B28]/25 mb-4 flex items-center justify-center"
      >
        <img
          src={isHovered && product.images[1] ? product.images[1] : product.thumbnail}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            isHovered ? 'scale-108 rotate-1' : 'scale-100'
          }`}
        />

        {/* Quick Peek Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setQuickViewProduct(product);
          }}
          className="absolute bottom-2.5 left-2.5 bg-[#FFFBF8] text-[#3D2B28] text-xs font-bold px-3 py-1.5 rounded-full border border-[#3D2B28] opacity-0 group-hover:opacity-100 transition-opacity shadow-[2px_2px_0px_#3D2B28] flex items-center gap-1 hover:bg-[#F9D342]"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Quick Peek</span>
        </button>
      </div>

      {/* Product Information */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 
              onClick={() => navigate('product-detail', product.id)}
              className="font-serif-display text-base sm:text-lg font-bold text-[#3D2B28] cursor-pointer hover:text-[#FA7B93] transition-colors leading-snug"
            >
              {product.name}
            </h3>
            <span className="font-mono font-bold text-sm sm:text-base text-[#FA7B93] whitespace-nowrap">
              {formatPrice(product.price)}
            </span>
          </div>

          <p className="font-hand text-base text-[#8C6D66] mt-0.5 line-clamp-2 leading-tight">
            "{product.tagline}"
          </p>
        </div>

        {/* Quick Add CTA */}
        <div className="mt-3.5 pt-3 border-t border-[#3D2B28]/10 flex items-center justify-between gap-2">
          <span className="text-[11px] font-mono text-[#8C6D66]">
            {product.stock <= 3 ? (
              <span className="text-[#FA7B93] font-bold">Only {product.stock} left!</span>
            ) : (
              'In Stock'
            )}
          </span>

          <button
            onClick={() => addToCart(product)}
            className="px-3.5 py-1.5 rounded-full bg-[#FA7B93] text-white hover:bg-[#F88D9E] font-bold text-xs border border-[#3D2B28] transition-all flex items-center gap-1.5 shadow-[2px_2px_0px_#3D2B28] active:scale-95"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>ADD TO BAG</span>
          </button>
        </div>

      </div>
    </div>
  );
};
