import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  Sparkles,
  Tag
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS } from '../data/mockData';

export const CartDrawer: React.FC = () => {
  const { 
    isCartOpen, 
    setIsCartOpen, 
    cart, 
    removeFromCart, 
    updateCartQuantity, 
    formatPrice,
    setIsCheckoutOpen,
    discountCode,
    discountPercent,
    applyDiscountCode,
    addToCart,
    navigate 
  } = useApp();

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState(false);
  const [promoSuccess, setPromoSuccess] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 3000;
  const progressToFreeShipping = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const amountNeeded = Math.max(0, freeShippingThreshold - subtotal);

  const discountAmount = (subtotal * discountPercent) / 100;
  const finalTotal = subtotal - discountAmount;

  const cartProductIds = cart.map(i => i.product.id);
  const recommendation = PRODUCTS.find(p => !cartProductIds.includes(p.id)) || PRODUCTS[0];

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError(false);
    setPromoSuccess(false);
    const valid = applyDiscountCode(promoInput);
    if (valid) {
      setPromoSuccess(true);
    } else {
      setPromoError(true);
    }
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-[#3D2B28]/40 backdrop-blur-xs"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-screen max-w-md bg-[#FFF7F6] border-l-2 border-[#3D2B28] shadow-2xl flex flex-col justify-between"
            >
              {/* Header */}
              <div className="p-5 border-b border-[#3D2B28]/15 bg-[#FFFBF8] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#FFAAA6] text-white flex items-center justify-center font-bold text-sm border border-[#3D2B28]">
                    ✿
                  </div>
                  <div>
                    <h3 className="font-serif-display text-lg font-black text-[#3D2B28]">
                      YOUR SWEET SHOPPING BAG
                    </h3>
                    <p className="text-[11px] font-mono text-[#8C6D66]">
                      {cart.reduce((sum, i) => sum + i.quantity, 0)} handcrafted pieces waiting
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 rounded-full border border-[#3D2B28] bg-white hover:bg-[#FFAAA6] hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Free Shipping Progress Indicator */}
              <div className="px-5 py-2.5 bg-[#FFF0F2] border-b border-[#3D2B28]/15 text-xs">
                {amountNeeded > 0 ? (
                  <div className="space-y-1">
                    <p className="font-medium text-[#3D2B28]">
                      Add <span className="font-mono font-bold text-[#FA7B93]">{formatPrice(amountNeeded)}</span> more for <strong>FREE shipping</strong>! 📦
                    </p>
                    <div className="w-full bg-white h-2 rounded-full border border-[#3D2B28]/20 overflow-hidden">
                      <div 
                        className="bg-[#FA7B93] h-full transition-all duration-300 rounded-full"
                        style={{ width: `${progressToFreeShipping}%` }}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 text-[#FA7B93] font-bold">
                    <Sparkles className="w-3.5 h-3.5 text-[#F9D342]" />
                    <span>Hooray! You unlocked FREE Ceramic Shipping! ✿</span>
                  </div>
                )}
              </div>

              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-5 space-y-3.5">
                {cart.length === 0 ? (
                  <div className="text-center py-12 space-y-3">
                    <div className="w-16 h-16 mx-auto rounded-full bg-[#FFEAE5] border border-[#3D2B28] flex items-center justify-center text-3xl shadow-xs">
                      ☕️
                    </div>
                    <h4 className="font-serif-display text-lg font-bold text-[#3D2B28]">
                      Your bag is empty!
                    </h4>
                    <p className="font-hand text-base text-[#8C6D66]">
                      "Go discover sweet pastel pottery."
                    </p>
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        navigate('shop');
                      }}
                      className="px-5 py-2 rounded-full bg-[#FA7B93] text-white font-bold text-xs border border-[#3D2B28] shadow-xs"
                    >
                      BROWSE ALL CERAMICS →
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="p-3 rounded-2xl border border-[#3D2B28]/20 bg-[#FFFBF8] shadow-xs flex gap-3 items-center"
                    >
                      <img
                        src={item.product.thumbnail}
                        alt={item.product.name}
                        className="w-16 h-16 rounded-xl object-cover border border-[#3D2B28]/20 bg-white flex-shrink-0"
                      />

                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif-display text-sm font-bold text-[#3D2B28] truncate">
                          {item.product.name}
                        </h4>
                        <p className="font-mono text-xs font-bold text-[#FA7B93] mt-0.5">
                          {formatPrice(item.product.price)}
                        </p>

                        {/* Quantity Stepper */}
                        <div className="flex items-center gap-2 mt-1.5">
                          <div className="flex items-center border border-[#3D2B28]/30 rounded-lg bg-white overflow-hidden">
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                              className="p-1 hover:bg-[#FFEAE5] text-[#3D2B28]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-mono text-xs font-bold px-2">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                              className="p-1 hover:bg-[#FFEAE5] text-[#3D2B28]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="p-1 rounded-lg text-[#8C6D66] hover:text-[#FA7B93] transition-colors ml-auto"
                            title="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}

                {/* You Might Also Like cross-sell */}
                {cart.length > 0 && recommendation && (
                  <div className="mt-5 pt-3 border-t border-dashed border-[#3D2B28]/20">
                    <span className="text-[10px] font-mono font-bold text-[#8C6D66] uppercase block mb-1.5">
                      YOU MIGHT ALSO LIKE...
                    </span>
                    <div className="p-2.5 rounded-2xl bg-[#FFFBF8] border border-[#3D2B28]/20 flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2">
                        <img
                          src={recommendation.thumbnail}
                          alt={recommendation.name}
                          className="w-10 h-10 rounded-lg object-cover border border-[#3D2B28]/20"
                        />
                        <div>
                          <p className="font-serif-display text-xs font-bold text-[#3D2B28] truncate max-w-[130px]">
                            {recommendation.name}
                          </p>
                          <span className="font-mono text-xs font-bold text-[#FA7B93]">
                            {formatPrice(recommendation.price)}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => addToCart(recommendation)}
                        className="px-2.5 py-1 rounded-full bg-[#F9D342] text-[#3D2B28] font-bold text-xs border border-[#3D2B28] hover:bg-[#FBE174] transition-colors"
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer / Summary */}
              {cart.length > 0 && (
                <div className="p-5 border-t border-[#3D2B28]/15 bg-[#FFFBF8] space-y-3">
                  
                  {/* Promo Code Input */}
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (try SPARKLE10)"
                      className="flex-1 px-3 py-1.5 text-xs rounded-xl border border-[#3D2B28]/30 bg-white font-mono uppercase focus:outline-none focus:ring-1 focus:ring-[#FA7B93]"
                    />
                    <button
                      type="submit"
                      className="px-3.5 py-1.5 rounded-xl bg-[#3D2B28] text-white font-bold text-xs hover:bg-[#FA7B93] transition-colors"
                    >
                      APPLY
                    </button>
                  </form>

                  {discountPercent > 0 && (
                    <div className="flex items-center justify-between text-xs text-[#FA7B93] font-bold bg-[#FFEAE5] p-2 rounded-lg border border-[#FFAAA6]">
                      <span className="flex items-center gap-1">
                        <Tag className="w-3 h-3" /> Code {discountCode} Applied (-{discountPercent}%)
                      </span>
                      <span>-{formatPrice(discountAmount)}</span>
                    </div>
                  )}

                  {promoError && (
                    <p className="text-[10px] text-[#FA7B93] font-bold">
                      Invalid code! Try "SPARKLE10" or "STUDIO20"
                    </p>
                  )}

                  {/* Price Totals */}
                  <div className="space-y-1 text-xs text-[#7A635E]">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-mono font-bold text-[#3D2B28]">{formatPrice(subtotal)}</span>
                    </div>

                    <div className="flex justify-between">
                      <span>Standard Packaging & Transit</span>
                      <span className="font-mono font-bold text-[#3D2B28]">
                        {amountNeeded === 0 ? <span className="text-[#FA7B93]">FREE</span> : formatPrice(150)}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm font-black text-[#3D2B28] pt-2 border-t border-[#3D2B28]/15">
                      <span className="font-serif-display">TOTAL</span>
                      <span className="font-mono text-base text-[#FA7B93]">
                        {formatPrice(finalTotal + (amountNeeded === 0 ? 0 : 150))}
                      </span>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <button
                    onClick={handleProceedToCheckout}
                    className="w-full py-3 rounded-full bg-[#FA7B93] text-white font-bold text-xs sm:text-sm border-2 border-[#3D2B28] hover:bg-[#F88D9E] transition-all shadow-[2px_2px_0px_#3D2B28] flex items-center justify-center gap-2"
                  >
                    <span>PROCEED TO CHECKOUT ✿</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-center text-[9px] font-mono text-[#8C6D66]">
                    🔒 Secured with UPI, Credit Cards, NetBanking & Razorpay
                  </p>
                </div>
              )}

            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
