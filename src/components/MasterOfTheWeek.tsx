import React from 'react';
import { MASTER_OF_THE_WEEK } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { Sparkles, Music } from 'lucide-react';

export const MasterOfTheWeek: React.FC = () => {
  const { navigate } = useApp();
  const artist = MASTER_OF_THE_WEEK;

  return (
    <section className="py-16 md:py-24 bg-[#FFF7F6] border-b-2 border-[#3D2B28]/15 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Magazine Feature Layout */}
        <div className="bg-[#FFFBF8] p-6 sm:p-10 md:p-14 rounded-[40px_20px_45px_24px] border-2 border-[#3D2B28] shadow-[6px_6px_0px_#FFAAA6] relative">
          
          {/* Magazine Header Sticker */}
          <div className="flex items-center justify-between border-b border-[#3D2B28]/15 pb-5 mb-8">
            <div className="flex items-center gap-3">
              <span className="bg-[#3D2B28] text-[#F9D342] font-mono text-xs font-bold px-3 py-1 rounded-full uppercase">
                STUDIO RESIDENT SPOTLIGHT
              </span>
              <span className="font-mono text-xs text-[#8C6D66] hidden sm:inline">
                VOL. 4 • AUGUST 2026
              </span>
            </div>

            <div className="bg-[#FA7B93] text-white px-3.5 py-1 rounded-full font-hand text-lg font-bold border border-[#3D2B28] rotate-2 shadow-xs">
              ✦ Master of the Week
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left Artist Imagery Collage */}
            <div className="lg:col-span-5 relative">
              <div className="relative z-10 w-full aspect-[4/5] rounded-[28px_14px_32px_18px] overflow-hidden border-2 border-[#3D2B28] shadow-[5px_5px_0px_#F9D342] bg-[#FFEAE5]">
                <img
                  src={artist.avatar}
                  alt={artist.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Overlapping Small Studio Snapshot */}
              <div className="absolute -bottom-5 -right-5 w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden border-2 border-[#3D2B28] shadow-[4px_4px_0px_#3D2B28] hidden sm:block bg-white rotate-6">
                <img
                  src={artist.studioImage}
                  alt="Studio shot"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="absolute -top-3 -left-3 bg-[#FFAAA6] text-[#3D2B28] font-mono text-xs font-black px-3 py-1 rounded-full border border-[#3D2B28] -rotate-6 shadow-xs">
                {artist.handle}
              </div>
            </div>

            {/* Right Editorial Story */}
            <div className="lg:col-span-7 lg:pl-4">
              
              <span className="text-xs font-mono font-bold tracking-widest text-[#FA7B93] uppercase">
                {artist.title}
              </span>

              <h2 className="font-serif-display text-3xl sm:text-5xl font-black text-[#3D2B28] tracking-tight mt-1 mb-3">
                {artist.name}
              </h2>

              {/* Big Pull Quote */}
              <blockquote className="font-hand text-2xl sm:text-3xl text-[#FA7B93] font-bold leading-snug mb-5 border-l-4 border-[#FFAAA6] pl-4">
                "{artist.quote}"
              </blockquote>

              <p className="text-xs sm:text-sm md:text-base text-[#6A524D] leading-relaxed mb-6">
                {artist.bio}
              </p>

              {/* Fun Artist Facts */}
              <div className="bg-[#FFF0F2] p-4 sm:p-5 rounded-2xl border border-[#3D2B28]/20 grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#8C6D66] uppercase block">
                    FAVORITE PIECE TO THROW
                  </span>
                  <span className="font-serif-display text-sm font-bold text-[#3D2B28]">
                    {artist.favoritePiece}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-mono font-bold text-[#8C6D66] uppercase block flex items-center gap-1">
                    <Music className="w-3 h-3 text-[#FA7B93]" /> STUDIO PLAYLIST PICK
                  </span>
                  <span className="font-serif-display text-sm font-bold text-[#3D2B28]">
                    {artist.playlistPick}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => navigate('about')}
                  className="px-6 py-3 rounded-full bg-[#FA7B93] text-white font-bold text-xs sm:text-sm border-2 border-[#3D2B28] hover:bg-[#F88D9E] transition-all shadow-[3px_3px_0px_#3D2B28] flex items-center gap-2"
                >
                  <span>MEET THE MAKERS →</span>
                </button>

                <button
                  onClick={() => navigate('shop')}
                  className="px-6 py-3 rounded-full bg-[#FFFBF8] text-[#3D2B28] font-bold text-xs sm:text-sm border-2 border-[#3D2B28] hover:bg-[#F9D342] transition-all"
                >
                  Shop Ananya’s Works
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
