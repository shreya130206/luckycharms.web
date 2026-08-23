import React from 'react';
import { WHY_LUCKY_CHARM } from '../data/mockData';
import { Sparkles, Heart, Coffee, Smile, HandMetal } from 'lucide-react';
import { motion } from 'motion/react';

export const WhyLuckyCharm: React.FC = () => {
  const getIcon = (idx: number) => {
    switch (idx) {
      case 0: return <Heart className="w-6 h-6 text-[#FA7B93]" />;
      case 1: return <Sparkles className="w-6 h-6 text-[#F9D342]" />;
      case 2: return <Coffee className="w-6 h-6 text-[#FFB085]" />;
      case 3: return <Smile className="w-6 h-6 text-[#7BC88F]" />;
      default: return <Sparkles className="w-6 h-6 text-[#FA7B93]" />;
    }
  };

  const getCardBg = (idx: number) => {
    switch (idx) {
      case 0: return 'bg-[#FFEAE5]';
      case 1: return 'bg-[#FFF3D6]';
      case 2: return 'bg-[#FFE6D9]';
      case 3: return 'bg-[#EBF7EE]';
      default: return 'bg-white';
    }
  };

  return (
    <section className="py-16 md:py-24 bg-[#FFFBF8] border-b-2 border-[#3D2B28]/15 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#7BC88F] text-white font-mono text-xs font-bold mb-3 border border-[#3D2B28] shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#F9D342]" />
            <span>OUR PROMISE</span>
          </div>
          <h2 className="font-serif-display text-3xl sm:text-5xl md:text-6xl font-black text-[#3D2B28] tracking-tight">
            WHY LUCKY CHARM?
          </h2>
          <p className="text-sm sm:text-base text-[#6D534E] mt-2 font-medium">
            Things worth keeping, made by hand for happy homes.
          </p>
        </div>

        {/* Four Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_LUCKY_CHARM.map((feat, idx) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`p-7 rounded-3xl border-2 border-[#3D2B28] ${getCardBg(idx)} shadow-[4px_4px_0px_#3D2B28] flex flex-col justify-between hover:shadow-[6px_6px_0px_#3D2B28] hover:-translate-y-1 transition-all`}
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-white border-2 border-[#3D2B28] flex items-center justify-center mb-5 shadow-[2px_2px_0px_#3D2B28]">
                  {getIcon(idx)}
                </div>

                <h3 className="font-serif-display text-2xl font-black text-[#3D2B28] tracking-tight mb-3">
                  {feat.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#5A4540] font-medium leading-relaxed">
                  {feat.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#3D2B28]/15 flex items-center justify-between text-xs font-mono font-bold text-[#3D2B28]/60">
                <span>0{idx + 1}</span>
                <span>✦</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
