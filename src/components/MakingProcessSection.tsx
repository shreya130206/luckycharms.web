import React from 'react';
import { MAKING_STEPS } from '../data/mockData';
import { Sparkles, Flame } from 'lucide-react';
import { motion } from 'motion/react';

export const MakingProcessSection: React.FC = () => {
  const stepColors = [
    'bg-[#FFEAE5] border-[#FFAAA6]',
    'bg-[#FFF3D6] border-[#F9D342]',
    'bg-[#FFE6D9] border-[#FFB085]',
    'bg-[#EBF7EE] border-[#7BC88F]',
    'bg-[#F3E8FF] border-[#D2C93A]',
    'bg-[#FFF0F2] border-[#FA7B93]',
  ];

  const stepEmojis = ['🧱', '✨', '🔥', '🎨', '⚡️', '🍀'];

  return (
    <section className="py-16 md:py-24 bg-[#FFFBF8] border-b-2 border-[#3D2B28]/15 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFAAA6] text-white font-mono text-xs font-bold mb-3 border border-[#3D2B28] shadow-xs">
            <Flame className="w-3.5 h-3.5 text-[#F9D342]" />
            <span>THE MAKING PROCESS</span>
          </div>
          <h2 className="font-serif-display text-3xl sm:text-5xl md:text-6xl font-black text-[#3D2B28] tracking-tight">
            FROM CLAY TO CHARM.
          </h2>
          <p className="text-base sm:text-lg text-[#5A4540] font-medium mt-3">
            Every Lucky Charm piece begins as a simple lump of clay. <br className="hidden sm:inline" />
            <span className="font-bold text-[#FA7B93]">Then things get interesting.</span>
          </p>
        </div>

        {/* 6 Step Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {MAKING_STEPS.map((stepItem, idx) => (
            <motion.div
              key={stepItem.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className={`p-6 sm:p-7 rounded-3xl border-2 border-[#3D2B28] ${stepColors[idx % stepColors.length]} shadow-[4px_4px_0px_#3D2B28] flex flex-col justify-between hover:shadow-[6px_6px_0px_#3D2B28] hover:-translate-y-1 transition-all group`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-xs font-black px-3 py-1 rounded-full bg-white border border-[#3D2B28] text-[#3D2B28] shadow-xs">
                    STEP {stepItem.step}
                  </span>
                  <span className="text-2xl">{stepEmojis[idx]}</span>
                </div>

                <h3 className="font-serif-display text-2xl font-black text-[#3D2B28] mb-2 group-hover:text-[#FA7B93] transition-colors">
                  {stepItem.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#5A4540] leading-relaxed font-medium">
                  {stepItem.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#3D2B28]/15 flex items-center justify-between text-[11px] font-mono text-[#8C6D66]">
                <span>Lucky Charm Studio</span>
                <span>✦</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
