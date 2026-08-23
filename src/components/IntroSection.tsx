import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const IntroSection: React.FC = () => {
  const { navigate } = useApp();

  return (
    <section className="py-16 md:py-24 bg-[#FFFBF8] border-b-2 border-[#3D2B28]/15 relative overflow-hidden">
      {/* Decorative floating clay symbols */}
      <div className="absolute top-8 left-8 text-[#FFAAA6] text-3xl font-bold select-none pointer-events-none">
        ✿
      </div>
      <div className="absolute bottom-10 right-10 text-[#7BC88F] text-4xl select-none pointer-events-none">
        🍀
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#FFAAA6] text-white font-mono text-xs font-bold mb-4 border border-[#3D2B28] shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#F9D342]" />
            <span>WELCOME TO THE STUDIO</span>
          </div>

          <h2 className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-black text-[#3D2B28] tracking-tight leading-tight mb-6">
            COME PLAY WITH CLAY.
          </h2>

          <div className="space-y-4 text-base sm:text-lg md:text-xl text-[#5A4540] font-medium leading-relaxed max-w-2xl mx-auto">
            <p>
              Lucky Charm is a little ceramic studio where everyday objects become tiny pieces of art.
            </p>
            <p>
              We make mugs you’ll want to wake up for, bowls that make leftovers look fancy, vases that deserve their own corner and curious little things you probably didn’t know you needed.
            </p>
            <p className="font-bold text-[#3D2B28]">
              And when you’re ready to get your hands dirty, come make something with us.
            </p>
            <p className="font-hand text-2xl sm:text-3xl text-[#FA7B93] font-bold pt-2">
              ~ No experience. No pressure. Just clay, creativity and a very good time. ~
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => navigate('about')}
              className="px-6 py-3 rounded-full bg-[#FFFBF8] text-[#3D2B28] font-bold text-sm border-2 border-[#3D2B28] hover:bg-[#F9D342] transition-all shadow-[3px_3px_0px_#3D2B28] flex items-center gap-2 group"
            >
              <span>OUR STORY</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => navigate('workshops')}
              className="px-6 py-3 rounded-full bg-[#7BC88F] text-white font-bold text-sm border-2 border-[#3D2B28] hover:bg-[#68B87C] transition-all shadow-[3px_3px_0px_#3D2B28] flex items-center gap-2"
            >
              <span>VISIT THE STUDIO</span>
              <span>🍀</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
