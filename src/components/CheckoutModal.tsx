import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  CheckCircle, 
  ShieldCheck, 
  CreditCard, 
  Smartphone, 
  Building2, 
  Truck, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CheckoutModal: React.FC = () => {
  const { 
    isCheckoutOpen, 
    setIsCheckoutOpen, 
    cart, 
    clearCart, 
    formatPrice, 
    discountPercent, 
    triggerConfetti,
    navigate 
  } = useApp();

  const [step, setStep] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState({
    name: 'Ananya Deshmukh',
    email: 'ananya.d@example.com',
    phone: '+91 98765 43210',
    address: 'Flat 402, Sunshine Meadows, 100 Feet Rd',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560038',
    paymentMethod: 'upi',
    upiId: 'ananya@oksbi',
    notes: 'Please pack the moody mug with extra love!'
  });

  const [orderId, setOrderId] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountAmount = (subtotal * discountPercent) / 100;
  const shipping = subtotal >= 3000 ? 0 : 150;
  const total = subtotal - discountAmount + shipping;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = `OOF-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedId);
    setStep('success');
    triggerConfetti();
    clearCart();
  };

  const handleClose = () => {
    setIsCheckoutOpen(false);
    setStep('form');
  };

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative w-full max-w-2xl bg-[#FFF8E8] rounded-3xl border-3 border-[#222222] shadow-2xl overflow-hidden my-8 z-10 max-h-[90vh] flex flex-col"
          >
            {/* Modal Header */}
            <div className="p-6 border-b-2 border-[#222222] bg-[#FAF6EE] flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#F05A78] text-white flex items-center justify-center font-bold text-sm">
                  ☻
                </div>
                <div>
                  <h3 className="font-serif-display text-xl font-black text-[#222222]">
                    {step === 'form' ? 'LET’S MAKE IT OFFICIAL' : 'ORDER CONFIRMED!'}
                  </h3>
                  <p className="text-xs font-mono text-[#666666]">
                    {step === 'form' ? 'Safe delivery right from our kiln to your shelf' : 'Yay! Your ceramics are coming!'}
                  </p>
                </div>
              </div>

              <button
                onClick={handleClose}
                className="p-2 rounded-full border-2 border-[#222222] bg-[#FFF8E8] hover:bg-[#F05A78] hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto flex-1">
              {step === 'form' ? (
                <form onSubmit={handleSubmitOrder} className="space-y-6">
                  
                  {/* Order Preview Accordion */}
                  <div className="bg-[#FAF6EE] p-4 rounded-2xl border-2 border-[#222222]">
                    <span className="text-xs font-mono font-bold uppercase text-[#777777] block mb-2">
                      ITEMS IN THIS ADOPTION ({cart.length})
                    </span>
                    <div className="space-y-2">
                      {cart.map((item) => (
                        <div key={item.product.id} className="flex justify-between items-center text-xs">
                          <span className="font-bold text-[#222222]">
                            {item.quantity}x {item.product.name}
                          </span>
                          <span className="font-mono text-[#555555]">
                            {formatPrice(item.product.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                      <div className="pt-2 border-t border-[#222222]/20 flex justify-between font-bold text-sm">
                        <span>Total Payable:</span>
                        <span className="text-[#F05A78] font-mono">{formatPrice(total)}</span>
                      </div>
                    </div>
                  </div>

                  {/* 1. Contact Information */}
                  <div>
                    <h4 className="font-serif-display text-base font-bold text-[#222222] mb-3 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#F5C84C] border border-[#222222] text-xs flex items-center justify-center">1</span>
                      <span>Contact & Shipping Details</span>
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="font-bold text-[#444444] block mb-1">Full Name</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full p-2.5 rounded-xl border-2 border-[#222222] bg-white focus:ring-2 focus:ring-[#F05A78]"
                        />
                      </div>

                      <div>
                        <label className="font-bold text-[#444444] block mb-1">Phone Number (For Delivery SMS)</label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full p-2.5 rounded-xl border-2 border-[#222222] bg-white focus:ring-2 focus:ring-[#F05A78]"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="font-bold text-[#444444] block mb-1">Email Address</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full p-2.5 rounded-xl border-2 border-[#222222] bg-white focus:ring-2 focus:ring-[#F05A78]"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="font-bold text-[#444444] block mb-1">Street Address / House No.</label>
                        <input
                          type="text"
                          required
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          className="w-full p-2.5 rounded-xl border-2 border-[#222222] bg-white focus:ring-2 focus:ring-[#F05A78]"
                        />
                      </div>

                      <div>
                        <label className="font-bold text-[#444444] block mb-1">City</label>
                        <input
                          type="text"
                          required
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className="w-full p-2.5 rounded-xl border-2 border-[#222222] bg-white"
                        />
                      </div>

                      <div>
                        <label className="font-bold text-[#444444] block mb-1">Pincode</label>
                        <input
                          type="text"
                          required
                          value={formData.pincode}
                          onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                          className="w-full p-2.5 rounded-xl border-2 border-[#222222] bg-white"
                        />
                      </div>
                    </div>
                  </div>

                  {/* 2. Payment Method */}
                  <div>
                    <h4 className="font-serif-display text-base font-bold text-[#222222] mb-3 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#78C9D9] border border-[#222222] text-xs flex items-center justify-center">2</span>
                      <span>Payment Method</span>
                    </h4>

                    <div className="grid grid-cols-3 gap-2 mb-3">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, paymentMethod: 'upi' })}
                        className={`p-3 rounded-2xl border-2 border-[#222222] text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
                          formData.paymentMethod === 'upi' ? 'bg-[#F05A78] text-white shadow-[2px_2px_0px_#222222]' : 'bg-white text-[#222222]'
                        }`}
                      >
                        <Smartphone className="w-4 h-4" />
                        <span>UPI / GPay</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, paymentMethod: 'card' })}
                        className={`p-3 rounded-2xl border-2 border-[#222222] text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
                          formData.paymentMethod === 'card' ? 'bg-[#F05A78] text-white shadow-[2px_2px_0px_#222222]' : 'bg-white text-[#222222]'
                        }`}
                      >
                        <CreditCard className="w-4 h-4" />
                        <span>Card</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, paymentMethod: 'netbanking' })}
                        className={`p-3 rounded-2xl border-2 border-[#222222] text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
                          formData.paymentMethod === 'netbanking' ? 'bg-[#F05A78] text-white shadow-[2px_2px_0px_#222222]' : 'bg-white text-[#222222]'
                        }`}
                      >
                        <Building2 className="w-4 h-4" />
                        <span>NetBanking</span>
                      </button>
                    </div>

                    {formData.paymentMethod === 'upi' && (
                      <div className="bg-white p-3 rounded-xl border-2 border-[#222222]">
                        <label className="text-[11px] font-bold text-[#555555] block mb-1">Enter UPI ID / VPA</label>
                        <input
                          type="text"
                          value={formData.upiId}
                          onChange={(e) => setFormData({ ...formData, upiId: e.target.value })}
                          placeholder="e.g. yourname@okhdfcbank"
                          className="w-full text-xs font-mono font-bold p-2 rounded-lg border border-[#222222]"
                        />
                      </div>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-[#F05A78] text-white font-bold text-base border-3 border-[#222222] hover:bg-[#E94468] hover:scale-[1.01] active:scale-98 transition-all shadow-[4px_4px_0px_#222222] flex items-center justify-center gap-2"
                  >
                    <ShieldCheck className="w-5 h-5" />
                    <span>PAY {formatPrice(total)} & ADOPT CERAMICS</span>
                  </button>

                </form>
              ) : (
                <div className="text-center py-6 space-y-6">
                  <div className="w-20 h-20 rounded-full bg-[#7FBF72] text-white mx-auto flex items-center justify-center text-4xl border-3 border-[#222222] shadow-[4px_4px_0px_#222222] animate-bounce">
                    ✓
                  </div>

                  <div>
                    <span className="text-xs font-mono font-bold bg-[#F5C84C] text-[#222222] px-3 py-1 rounded-full border border-[#222222]">
                      BOOKING REF: #{orderId}
                    </span>
                    <h3 className="font-serif-display text-3xl sm:text-4xl font-black text-[#222222] mt-3">
                      YAY. YOUR CERAMICS ARE COMING!
                    </h3>
                    <p className="font-hand text-2xl text-[#F05A78] font-bold mt-1">
                      "We are wrapping them in cozy pink paper right now."
                    </p>
                  </div>

                  <div className="bg-[#FAF6EE] p-5 rounded-2xl border-2 border-[#222222] text-left text-xs space-y-2 max-w-md mx-auto">
                    <div className="flex justify-between">
                      <span className="text-[#666666]">Deliver to:</span>
                      <span className="font-bold text-[#222222]">{formData.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#666666]">Destination:</span>
                      <span className="font-bold text-[#222222]">{formData.city}, {formData.pincode}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#666666]">Estimated Dispatch:</span>
                      <span className="font-bold text-[#7FBF72]">Within 48 hours (Tracked Express)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#666666]">Amount Paid:</span>
                      <span className="font-mono font-black text-sm text-[#222222]">{formatPrice(total)}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap justify-center gap-3">
                    <button
                      onClick={handleClose}
                      className="px-6 py-3 rounded-full bg-[#222222] text-white font-bold text-xs sm:text-sm border-2 border-[#222222] hover:bg-[#F05A78] transition-colors"
                    >
                      CONTINUE BROWSING →
                    </button>
                  </div>
                </div>
              )}
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
