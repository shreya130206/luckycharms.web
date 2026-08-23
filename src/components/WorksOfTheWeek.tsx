import React from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/mockData';
import { Sparkles, ArrowUpRight } from 'lucide-react';

export const WorksOfTheWeek: React.FC = () => {
  const { navigate } = useApp();
  const featured = PRODUCTS.slice(0, 4);

  return (
    <section className="py-16 md:py-24 bg-[#FFF7F6] border-b-2 border-[#3D2B28]/15 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-xs font-mono font-bold tracking-widest text-[#FA7B93] uppercase">
              STUDIO CURATION / ISSUE NO. 14
            </span>
            <h2 className="font-serif-display text-4xl sm:text-6xl font-black text-[#3D2B28] tracking-tight mt-1">
              WORKS OF THE WEEK.
            </h2>
            <p className="font-hand text-2xl text-[#FA7B93] font-bold mt-1">
              "Hand-pinched, slightly wonky, utterly irreplaceable."
            </p>
          </div>

          <div className="hidden md:block">
            <span className="font-hand text-xl text-[#3D2B28] bg-[#F9D342] px-4 py-2 rounded-full border-2 border-[#3D2B28] rotate-2 inline-block shadow-[3px_3px_0px_#3D2B28]">
              ✿ Each piece has its own personality!
            </span>
          </div>
        </div>

        {/* Asymmetrical Editorial Collage Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Big Feature Item */}
          <div 
            onClick={() => navigate('product-detail', featured[0].id)}
            className="md:col-span-7 bg-[#FFFBF8] p-6 sm:p-8 rounded-[36px_18px_40px_20px] border-2 border-[#3D2B28] shadow-[5px_5px_0px_#3D2B28] cursor-pointer group hover:shadow-[7px_7px_0px_#FA7B93] transition-all flex flex-col justify-between"
          >
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <span className="bg-[#FA7B93] text-white text-xs font-mono font-bold px-3 py-1 rounded-full border border-[#3D2B28]">
                  FEATURED PIECE
                </span>
                <span className="font-hand text-xl font-bold text-[#FA7B93] group-hover:underline flex items-center gap-1">
                  Peek this piece <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <div className="overflow-hidden aspect-[4/3] rounded-2xl border border-[#3D2B28]/25 mb-6 bg-[#FFEAE5] relative">
                <img
                  src={featured[0].images[0]}
                  alt={featured[0].name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-3 left-3 bg-[#FFFBF8] text-[#3D2B28] px-3 py-1 rounded-full font-hand text-lg font-bold border border-[#3D2B28] rotate-[-2deg] shadow-xs">
                  Glaze experiment #42 ✨
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-serif-display text-2xl sm:text-4xl font-black text-[#3D2B28] group-hover:text-[#FA7B93] transition-colors">
                {featured[0].name}
              </h3>
              <p className="font-hand text-xl text-[#7A635E] mt-1 mb-3">
                "{featured[0].tagline}"
              </p>
              <p className="text-xs sm:text-sm text-[#5A433E] leading-relaxed line-clamp-2">
                {featured[0].description}
              </p>
            </div>
          </div>

          {/* Right Stack of 2 Editorial Cards */}
          <div className="md:col-span-5 flex flex-col gap-6 justify-between">
            
            {/* Top Sub-feature */}
            <div 
              onClick={() => navigate('product-detail', featured[1].id)}
              className="bg-[#FFFBF8] p-5 rounded-[24px_32px_16px_36px] border-2 border-[#3D2B28] shadow-[4px_4px_0px_#3D2B28] cursor-pointer group hover:bg-[#FFEFEF] transition-all flex gap-4 items-center"
            >
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden border border-[#3D2B28]/25 flex-shrink-0 bg-[#FFEAE5]">
                <img
                  src={featured[1].thumbnail}
                  alt={featured[1].name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold bg-[#F9D342] text-[#3D2B28] px-2 py-0.5 rounded-full border border-[#3D2B28]">
                  {featured[1].badge || 'LIMITED'}
                </span>
                <h4 className="font-serif-display text-base sm:text-lg font-bold text-[#3D2B28] group-hover:text-[#FA7B93] transition-colors mt-1">
                  {featured[1].name}
                </h4>
                <p className="font-hand text-sm text-[#7A635E] line-clamp-2 mt-0.5">
                  "{featured[1].tagline}"
                </p>
              </div>
            </div>

            {/* Bottom Sub-feature */}
            <div 
              onClick={() => navigate('product-detail', featured[2].id)}
              className="bg-[#FFFBF8] p-5 rounded-[32px_18px_36px_20px] border-2 border-[#3D2B28] shadow-[4px_4px_0px_#3D2B28] cursor-pointer group hover:bg-[#FFF8E6] transition-all flex gap-4 items-center"
            >
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden border border-[#3D2B28]/25 flex-shrink-0 bg-[#FFF3D6]">
                <img
                  src={featured[2].thumbnail}
                  alt={featured[2].name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold bg-[#D2C93A] text-white px-2 py-0.5 rounded-full border border-[#3D2B28]">
                  {featured[2].badge || 'NEW'}
                </span>
                <h4 className="font-serif-display text-base sm:text-lg font-bold text-[#3D2B28] group-hover:text-[#FA7B93] transition-colors mt-1">
                  {featured[2].name}
                </h4>
                <p className="font-hand text-sm text-[#7A635E] line-clamp-2 mt-0.5">
                  "{featured[2].tagline}"
                </p>
              </div>
            </div>

            {/* Editorial handwritten note box */}
            <div className="bg-[#FFFBF8] p-4 rounded-2xl border-2 border-dashed border-[#FFAAA6] text-center">
              <p className="font-hand text-xl text-[#3D2B28] font-bold">
                "Clay doesn't judge. It just wants to be loved."
              </p>
              <span className="text-[11px] font-mono text-[#8C6D66]">— Studio Mantra #1</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
