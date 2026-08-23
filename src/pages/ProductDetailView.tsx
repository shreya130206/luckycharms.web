import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS, REVIEWS } from '../data/mockData';
import { ProductCard } from '../components/ProductCard';
import { 
  ShoppingBag, 
  Heart, 
  Sparkles, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  ArrowLeft, 
  Star,
  Check,
  Flame,
  Coffee
} from 'lucide-react';

export const ProductDetailView: React.FC = () => {
  const { 
    selectedProductId, 
    addToCart, 
    formatPrice, 
    wishlist, 
    toggleWishlist, 
    navigate 
  } = useApp();

  const product = PRODUCTS.find(p => p.id === selectedProductId) || PRODUCTS[0];
  const [selectedImgIndex, setSelectedImgIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const isSaved = wishlist.includes(product.id);

  // Related products
  const related = PRODUCTS.filter(p => p.id !== product.id).slice(0, 3);

  return (
    <div className="py-10 md:py-16 bg-[#FFF7F6] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <button
          onClick={() => navigate('shop')}
          className="mb-8 inline-flex items-center gap-2 text-xs font-bold font-mono text-[#5A4540] hover:text-[#FA7B93] bg-[#FFFBF8] px-4 py-2 rounded-full border border-[#3D2B28] shadow-[2px_2px_0px_#3D2B28] transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO ALL CERAMICS</span>
        </button>

        {/* Main Product Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20">
          
          {/* Left: Multi-Image Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[4/3] sm:aspect-square rounded-3xl overflow-hidden border-2 border-[#3D2B28] shadow-[5px_5px_0px_#3D2B28] bg-white relative">
              <img
                src={product.images[selectedImgIndex] || product.thumbnail}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <div className="absolute top-4 left-4 bg-[#FA7B93] text-white text-xs font-black px-3 py-1 rounded-full border border-[#3D2B28] shadow-xs">
                  {product.badge}
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImgIndex(idx)}
                    className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all ${
                      selectedImgIndex === idx 
                        ? 'border-[#FA7B93] shadow-[3px_3px_0px_#3D2B28] scale-105' 
                        : 'border-[#3D2B28] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Detailed Product Buy Box */}
          <div className="lg:col-span-5 bg-[#FFFBF8] p-6 sm:p-8 rounded-3xl border-2 border-[#3D2B28] shadow-[5px_5px_0px_#3D2B28] space-y-6">
            
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-mono font-bold text-[#FA7B93] uppercase">
                  {product.collection || 'LUCKY CHARM CERAMICS'}
                </span>
                
                <div className="flex items-center gap-1 text-xs font-bold text-[#3D2B28]">
                  <Star className="w-4 h-4 fill-[#F9D342] text-[#F9D342]" />
                  <span>{product.rating} ({product.reviewsCount} reviews)</span>
                </div>
              </div>

              <h1 className="font-serif-display text-3xl sm:text-4xl font-black text-[#3D2B28]">
                {product.name}
              </h1>

              <p className="font-hand text-2xl text-[#FA7B93] font-bold mt-1">
                "{product.tagline}"
              </p>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-mono text-3xl font-black text-[#3D2B28]">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="font-mono text-base text-[#8C6D66] line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
            </div>

            <p className="text-sm text-[#5A4540] font-medium leading-relaxed">
              {product.description}
            </p>

            {/* Specifications Details */}
            <div className="bg-white p-4 rounded-2xl border-2 border-[#3D2B28] space-y-2 text-xs text-[#5A4540]">
              <div className="flex justify-between py-1 border-b border-[#3D2B28]/10">
                <span className="font-bold text-[#3D2B28]">Clay & Material:</span>
                <span>{product.material}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#3D2B28]/10">
                <span className="font-bold text-[#3D2B28]">Dimensions:</span>
                <span>{product.dimensions}</span>
              </div>
              {product.capacity && (
                <div className="flex justify-between py-1 border-b border-[#3D2B28]/10">
                  <span className="font-bold text-[#3D2B28]">Capacity:</span>
                  <span>{product.capacity}</span>
                </div>
              )}
              <div className="flex justify-between py-1">
                <span className="font-bold text-[#3D2B28]">Care Guide:</span>
                <span>{product.careInstructions}</span>
              </div>
            </div>

            {/* Quantity and Actions */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="flex items-center border-2 border-[#3D2B28] rounded-full bg-white overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-sm font-bold hover:bg-[#FFEAE5]"
                  >
                    -
                  </button>
                  <span className="font-mono text-sm font-bold px-3">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 text-sm font-bold hover:bg-[#FFEAE5]"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => addToCart(product, quantity)}
                  className="flex-1 py-3.5 rounded-full bg-[#FA7B93] text-white font-black text-sm border-2 border-[#3D2B28] hover:bg-[#F88D9E] hover:scale-105 active:scale-95 transition-all shadow-[3px_3px_0px_#3D2B28] flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>ADD TO CART</span>
                </button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-3.5 rounded-full border-2 border-[#3D2B28] transition-colors ${
                    isSaved ? 'bg-[#FA7B93] text-white' : 'bg-white text-[#3D2B28] hover:bg-[#FFEAE5]'
                  }`}
                  title="Save to Wishlist"
                >
                  <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="text-center text-[11px] font-mono font-bold text-[#7BC88F] flex items-center justify-center gap-1">
                <Check className="w-3.5 h-3.5" />
                <span>Handmade in small batch • Ready to dispatch in 24-48h</span>
              </div>
            </div>

            {/* Delivery & Assurance Guarantees */}
            <div className="pt-4 border-t border-[#3D2B28]/15 grid grid-cols-3 gap-2 text-center text-[11px] font-bold text-[#6D534E]">
              <div className="p-2 bg-white rounded-xl border border-[#3D2B28]/15">
                <Truck className="w-4 h-4 mx-auto mb-1 text-[#FA7B93]" />
                <span>Eco Shipping</span>
              </div>
              <div className="p-2 bg-white rounded-xl border border-[#3D2B28]/15">
                <ShieldCheck className="w-4 h-4 mx-auto mb-1 text-[#7BC88F]" />
                <span>Zero Breakage</span>
              </div>
              <div className="p-2 bg-white rounded-xl border border-[#3D2B28]/15">
                <Flame className="w-4 h-4 mx-auto mb-1 text-[#F9D342]" />
                <span>Cone 6 Durability</span>
              </div>
            </div>

          </div>

        </div>

        {/* Customer Reviews Section */}
        <div className="bg-[#FFFBF8] p-8 rounded-3xl border-2 border-[#3D2B28] shadow-[5px_5px_0px_#3D2B28] mb-20">
          <div className="flex items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-mono font-bold text-[#FA7B93] uppercase">LOVED BY OUR CLAY COMMUNITY</span>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-black text-[#3D2B28]">
                CUSTOMER STORIES & REVIEWS
              </h2>
            </div>
            <div className="flex items-center gap-1.5 text-base font-bold bg-[#F9D342] px-3.5 py-1 rounded-full border border-[#3D2B28]">
              <Star className="w-4 h-4 fill-[#3D2B28]" />
              <span>5.0 / 5.0</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((rev) => (
              <div key={rev.id} className="bg-white p-5 rounded-2xl border-2 border-[#3D2B28] shadow-xs">
                <div className="flex items-center gap-1 text-[#F9D342] mb-2">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <h4 className="font-serif-display font-black text-base text-[#3D2B28] mb-1">
                  {rev.title}
                </h4>
                <p className="text-xs text-[#5A4540] font-medium leading-relaxed mb-3">
                  "{rev.comment}"
                </p>
                <div className="flex items-center justify-between text-[11px] font-mono text-[#8C6D66] pt-2 border-t border-[#3D2B28]/10">
                  <span className="font-bold">{rev.author}</span>
                  <span>{rev.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Related Ceramics */}
        <div>
          <div className="text-center mb-10">
            <span className="text-xs font-mono font-bold text-[#FA7B93] uppercase">PAIR WITH MORE SWEET PIECES</span>
            <h2 className="font-serif-display text-3xl font-black text-[#3D2B28]">
              YOU MIGHT ALSO LOVE
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p, idx) => (
              <ProductCard key={p.id} product={p} shapeVariant={((idx % 4) + 1) as 1 | 2 | 3 | 4} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
