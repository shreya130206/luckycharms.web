import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, ArrowRight } from 'lucide-react';

export const BrandPhilosophy: React.FC = () => {
  const { navigate } = useApp();

  return (
    <section className="py-20 md:py-28 bg-[#FFAAA6] text-[#3D2B28] border-b-2 border-[#3D2B28]/15 relative overflow-hidden">
      
      {/* Decorative large typographic watermarks */}
      <div className="absolute top-4 left-6 text-white/15 font-serif-display text-8xl md:text-9xl font-black select-none pointer-events-none">
        SPARKLE
      </div>
      <div className="absolute bottom-4 right-6 text-white/15 font-serif-display text-8xl md:text-9xl font-black select-none pointer-events-none">
        CHARM
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFBF8] text-[#3D2B28] font-mono text-xs font-bold mb-8 border-2 border-[#3D2B28] shadow-[3px_3px_0px_#3D2B28] rotate-[-1deg]">
          <Sparkles className="w-3.5 h-3.5 text-[#FA7B93]" />
          <span>OUR SWEET POTTERY MANIFESTO</span>
        </div>

        <h2 className="font-serif-display text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.08] text-white drop-shadow-xs">
          "WE LIKE OUR CERAMICS SWEET & CHARMING."
        </h2>

        <p className="font-hand text-2xl sm:text-4xl text-[#FBE174] font-bold mt-4 mb-6 rotate-1 drop-shadow-xs">
          ~ Cotton candy colors, cheerful pottery & everyday joy ~
        </p>

        <p className="text-sm sm:text-base md:text-lg text-white/95 max-w-2xl mx-auto leading-relaxed mb-10">
          Mass-manufactured perfection is cold and impersonal. When you hold a Lucky Charm piece, you feel the human fingerprint, the cheerful wobble of clay shaped on a wheel, and the soft glossy splash of pastel glazes.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => navigate('about')}
            className="px-8 py-4 rounded-full bg-[#FFFBF8] text-[#3D2B28] font-bold text-xs sm:text-base border-2 border-[#3D2B28] hover:bg-[#F9D342] hover:scale-105 active:scale-95 transition-all shadow-[4px_4px_0px_#3D2B28] flex items-center gap-2"
          >
            <span>READ OUR FULL STORY</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => navigate('shop')}
            className="px-8 py-4 rounded-full bg-[#3D2B28] text-white font-bold text-xs sm:text-base border-2 border-[#3D2B28] hover:bg-[#FA7B93] transition-all shadow-[4px_4px_0px_#FFFBF8]"
          >
            DISCOVER THE CERAMICS →
          </button>
        </div>

      </div>
    </section>
  );
};
