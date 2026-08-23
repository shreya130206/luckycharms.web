import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/mockData';
import { Product } from '../types';
import { Sparkles, Dices, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const FUNNY_DIAGNOSES = [
  "You desperately need this strawberry mug. It understands your exact 8:15 AM soul.",
  "Obviously your sunny room is begging for this pastel wobbly vase.",
  "This little ceramic monster has your exact cozy sweet energy.",
  "Okay. This piece is completely delightful and we adore it for you.",
  "Doctor's orders: 350ml of warm hot cocoa in a cup with a cute daisy handle.",
  "Your flowers called. They want to sit in a cheerful handcrafted vase."
];

export const RandomCeramicGenerator: React.FC = () => {
  const { addToCart, formatPrice, navigate, triggerConfetti } = useApp();
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);
  const [diagnosis, setDiagnosis] = useState<string>(FUNNY_DIAGNOSES[0]);
  const [isSpinning, setIsSpinning] = useState<boolean>(false);

  const handleSurpriseMe = () => {
    setIsSpinning(true);
    let count = 0;
    const interval = setInterval(() => {
      const randomProd = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
      setSelectedProduct(randomProd);
      count++;
      if (count > 7) {
        clearInterval(interval);
        const finalProd = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
        const randomDiag = FUNNY_DIAGNOSES[Math.floor(Math.random() * FUNNY_DIAGNOSES.length)];
        setSelectedProduct(finalProd);
        setDiagnosis(randomDiag);
        setIsSpinning(false);
        triggerConfetti();
      }
    }, 90);
  };

  return (
    <section className="py-16 md:py-20 bg-[#FFF7F6] border-b-2 border-[#3D2B28]/15 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-[#FFFBF8] p-6 sm:p-10 md:p-12 rounded-[36px_18px_45px_24px] border-2 border-[#3D2B28] shadow-[5px_5px_0px_#FFB085] relative">
          
          <div className="absolute -top-4 -right-2 sm:-top-5 sm:right-8 bg-[#F9D342] text-[#3D2B28] px-4 py-1.5 rounded-full font-hand text-lg sm:text-xl font-bold border-2 border-[#3D2B28] rotate-3 shadow-[2px_2px_0px_#3D2B28]">
            ✦ Ceramic Fortune Teller ✿
          </div>

          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-xs font-mono font-bold tracking-widest text-[#3D2B28] uppercase bg-[#FFAAA6] px-3 py-1 rounded-full border border-[#3D2B28]">
              DECISION PARALYSIS ASSISTANT
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-black text-[#3D2B28] mt-3">
              WHAT SHOULD YOU GET?
            </h2>
            <p className="text-xs sm:text-sm text-[#7A635E] mt-2">
              Can’t decide between a strawberry mug and a sunshine vase? Let our ceramic oracle pick your match.
            </p>

            <button
              onClick={handleSurpriseMe}
              disabled={isSpinning}
              className="mt-6 px-8 py-3.5 rounded-full bg-[#FA7B93] text-white font-bold text-xs sm:text-sm border-2 border-[#3D2B28] hover:bg-[#F88D9E] hover:scale-105 active:scale-95 transition-all shadow-[4px_4px_0px_#3D2B28] inline-flex items-center gap-2"
            >
              <Dices className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`} />
              <span>{isSpinning ? 'CONSULTING THE KILN...' : 'SPIN THE WHEEL ✿'}</span>
            </button>
          </div>

          {/* Result Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedProduct.id}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-[#FFF0F2] p-5 sm:p-7 rounded-2xl border border-[#3D2B28]/25 shadow-[3px_3px_0px_#3D2B28] grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
            >
              <div className="md:col-span-5 flex justify-center">
                <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl border-2 border-[#3D2B28] overflow-hidden bg-white shadow-xs">
                  <img
                    src={selectedProduct.thumbnail}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="md:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="inline-block bg-[#F9D342] text-[#3D2B28] text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border border-[#3D2B28] mb-2">
                    {selectedProduct.category.toUpperCase()} • {selectedProduct.moodTag || 'HANDCRAFTED'}
                  </div>
                  
                  <h3 className="font-serif-display text-2xl sm:text-3xl font-black text-[#3D2B28]">
                    {selectedProduct.name}
                  </h3>

                  <p className="font-hand text-lg sm:text-xl text-[#FA7B93] font-bold mt-1 mb-2">
                    "{diagnosis}"
                  </p>

                  <p className="text-xs sm:text-sm text-[#7A635E] leading-relaxed line-clamp-3">
                    {selectedProduct.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#3D2B28]/15 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono text-[#8C6D66]">PRICE</span>
                    <span className="font-mono text-xl font-black text-[#FA7B93]">
                      {formatPrice(selectedProduct.price)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => navigate('product-detail', selectedProduct.id)}
                      className="px-4 py-2 rounded-full bg-white text-[#3D2B28] font-bold text-xs border border-[#3D2B28] hover:bg-[#F9D342] transition-colors"
                    >
                      DETAILS
                    </button>

                    <button
                      onClick={() => addToCart(selectedProduct)}
                      className="px-5 py-2 rounded-full bg-[#FA7B93] text-white font-bold text-xs border border-[#3D2B28] hover:bg-[#F88D9E] hover:scale-105 transition-all shadow-[2px_2px_0px_#3D2B28] flex items-center gap-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>ADD TO BAG →</span>
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
};
