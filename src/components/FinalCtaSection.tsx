import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const FinalCtaSection: React.FC = () => {
  const { navigate } = useApp();

  return (
    <section className="py-20 md:py-28 bg-[#FFAAA6] text-[#3D2B28] relative overflow-hidden border-b-2 border-[#3D2B28]">
      {/* Background playful stars and clover */}
      <div className="absolute top-10 left-10 text-white text-4xl select-none pointer-events-none opacity-80 animate-pulse">
        ✦
      </div>
      <div className="absolute bottom-10 right-14 text-white text-5xl select-none pointer-events-none opacity-80">
        ✿
      </div>
      <div className="absolute top-1/2 right-8 text-[#7BC88F] text-5xl select-none pointer-events-none">
        🍀
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#3D2B28] font-mono text-xs font-bold mb-5 border-2 border-[#3D2B28] shadow-[2px_2px_0px_#3D2B28]">
            <Sparkles className="w-3.5 h-3.5 text-[#FA7B93]" />
            <span>THE LUCKY CHARM INVITATION</span>
          </div>

          <h2 className="font-serif-display text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white drop-shadow-[2px_2px_0px_#3D2B28] leading-[1.05] mb-6">
            READY TO GET YOUR <br />
            HANDS DIRTY?
          </h2>

          <div className="space-y-1 text-base sm:text-xl font-bold text-[#3D2B28] max-w-lg mx-auto leading-relaxed mb-8">
            <p>Shop something handmade.</p>
            <p>Make something yourself.</p>
            <p>Or just come hang out with us.</p>
            <p className="font-hand text-2xl sm:text-3xl text-white pt-2">
              ~ There's always room for one more at Lucky Charm. ~
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => navigate('shop')}
              className="px-8 py-4 rounded-full bg-[#F9D342] text-[#3D2B28] font-black text-sm sm:text-base border-2 border-[#3D2B28] hover:bg-[#FBE174] hover:scale-105 active:scale-95 transition-all shadow-[4px_4px_0px_#3D2B28] flex items-center gap-2 group"
            >
              <span>SHOP THE COLLECTION</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => navigate('workshops')}
              className="px-8 py-4 rounded-full bg-[#FFFBF8] text-[#3D2B28] font-black text-sm sm:text-base border-2 border-[#3D2B28] hover:bg-[#FA7B93] hover:text-white hover:scale-105 active:scale-95 transition-all shadow-[4px_4px_0px_#3D2B28] flex items-center gap-2"
            >
              <span>BOOK A WORKSHOP</span>
              <span>🍀</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
