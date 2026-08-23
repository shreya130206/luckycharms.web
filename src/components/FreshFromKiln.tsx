import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/mockData';
import { Flame, Clock, ArrowRight, ShoppingBag, Bell, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const FreshFromKiln: React.FC = () => {
  const { addToCart, formatPrice, navigate, triggerConfetti } = useApp();
  const [timeLeft, setTimeLeft] = useState({ hours: 48, minutes: 22, seconds: 15 });
  const [notified, setNotified] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const dropProducts = PRODUCTS.filter(p => p.isNew || p.isLimitedEdition).slice(0, 3);

  const handleNotifyMe = () => {
    setNotified(true);
    triggerConfetti();
  };

  return (
    <section className="py-16 md:py-24 bg-[#FFAAA6] text-[#3D2B28] border-b-2 border-[#3D2B28]/15 relative overflow-hidden">
      
      {/* Background Graphic Elements */}
      <div className="absolute -top-12 -left-12 w-64 h-64 bg-[#F88D9E] rounded-full blur-2xl pointer-events-none opacity-40" />
      <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-[#F9D342]/30 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Drop Headline & Countdown Bar */}
        <div className="bg-[#FFFBF8] text-[#3D2B28] p-6 sm:p-10 rounded-3xl border-2 border-[#3D2B28] shadow-[6px_6px_0px_#3D2B28] mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFAAA6] text-white font-mono text-xs font-bold mb-3 border border-[#3D2B28]">
              <Sparkles className="w-4 h-4 text-[#FBE174]" />
              <span>LIMITED BATCH DROP NO. 042</span>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-black text-[#3D2B28] tracking-tight">
              FRESH FROM THE KILN.
            </h2>
            <p className="font-hand text-xl sm:text-2xl text-[#FA7B93] font-bold mt-1">
              "High fired at 1220°C. Cool to the touch. Ready for loving homes."
            </p>
          </div>

          {/* Countdown Clock */}
          <div className="bg-[#FFF0F2] text-[#3D2B28] p-5 rounded-2xl border-2 border-[#3D2B28] flex flex-col sm:flex-row items-center gap-6 shadow-[3px_3px_0px_#3D2B28]">
            <div className="text-center sm:text-left">
              <span className="text-[11px] font-mono text-[#FA7B93] block uppercase font-bold">
                NEXT DROP SCHEDULE
              </span>
              <span className="font-serif-display text-lg font-bold text-[#3D2B28]">
                FRIDAY / 7:00 PM
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex flex-col items-center bg-white px-3 py-2 rounded-xl min-w-[50px] border border-[#3D2B28]">
                <span className="font-mono text-2xl font-black text-[#3D2B28]">
                  {String(timeLeft.hours).padStart(2, '0')}
                </span>
                <span className="text-[9px] font-mono text-[#8C6D66]">HRS</span>
              </div>
              <span className="font-bold text-xl text-[#FA7B93]">:</span>
              <div className="flex flex-col items-center bg-white px-3 py-2 rounded-xl min-w-[50px] border border-[#3D2B28]">
                <span className="font-mono text-2xl font-black text-[#3D2B28]">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </span>
                <span className="text-[9px] font-mono text-[#8C6D66]">MIN</span>
              </div>
              <span className="font-bold text-xl text-[#FA7B93]">:</span>
              <div className="flex flex-col items-center bg-white px-3 py-2 rounded-xl min-w-[50px] border border-[#3D2B28]">
                <span className="font-mono text-2xl font-black text-[#FA7B93]">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </span>
                <span className="text-[9px] font-mono text-[#8C6D66]">SEC</span>
              </div>
            </div>

            {/* Notify Me Button */}
            {notified ? (
              <span className="text-xs font-bold text-[#D2C93A] bg-white px-3 py-2 rounded-full border border-[#3D2B28]">
                ✓ Drop Alert Set!
              </span>
            ) : (
              <button
                onClick={handleNotifyMe}
                className="px-4 py-2.5 rounded-full bg-[#F9D342] text-[#3D2B28] font-bold text-xs hover:bg-[#FBE174] transition-all border border-[#3D2B28] flex items-center gap-1.5 whitespace-nowrap shadow-[2px_2px_0px_#3D2B28]"
              >
                <Bell className="w-3.5 h-3.5" />
                <span>Notify Me</span>
              </button>
            )}

          </div>

        </div>

        {/* Drop Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {dropProducts.map((product) => (
            <div
              key={product.id}
              className="bg-[#FFFBF8] text-[#3D2B28] p-5 rounded-3xl border-2 border-[#3D2B28] shadow-[5px_5px_0px_#3D2B28] flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="bg-[#F9D342] text-[#3D2B28] text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border border-[#3D2B28]">
                    {product.badge || 'NEW DROP'}
                  </span>
                  <span className="text-xs font-bold text-[#FA7B93] font-mono">
                    Only {product.stock} made!
                  </span>
                </div>

                <div 
                  onClick={() => navigate('product-detail', product.id)}
                  className="cursor-pointer overflow-hidden aspect-square rounded-2xl border border-[#3D2B28]/25 mb-4 bg-[#FFEAE5]"
                >
                  <img
                    src={product.thumbnail}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <h3 
                  onClick={() => navigate('product-detail', product.id)}
                  className="font-serif-display text-xl font-bold text-[#3D2B28] cursor-pointer hover:text-[#FA7B93] transition-colors"
                >
                  {product.name}
                </h3>
                <p className="font-hand text-lg text-[#8C6D66] line-clamp-1 mt-0.5">
                  "{product.tagline}"
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[#3D2B28]/10 flex items-center justify-between">
                <span className="font-mono text-lg font-black text-[#FA7B93]">
                  {formatPrice(product.price)}
                </span>

                <button
                  onClick={() => addToCart(product)}
                  className="px-4 py-2 rounded-full bg-[#FA7B93] text-white font-bold text-xs border border-[#3D2B28] hover:bg-[#F88D9E] transition-all flex items-center gap-1.5 shadow-[2px_2px_0px_#3D2B28] active:scale-95"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>CLAIM PIECE</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Explore Button */}
        <div className="mt-12 text-center">
          <button
            onClick={() => navigate('shop')}
            className="px-8 py-3.5 rounded-full bg-[#FFFBF8] text-[#3D2B28] font-bold text-sm sm:text-base border-2 border-[#3D2B28] hover:bg-[#F9D342] transition-all shadow-[4px_4px_0px_#3D2B28] inline-flex items-center gap-2"
          >
            <span>EXPLORE ENTIRE COLLECTION →</span>
          </button>
        </div>

      </div>
    </section>
  );
};
