import React from 'react';
import { COMMUNITY_CREATIONS } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { Sparkles, Heart, ArrowRight } from 'lucide-react';

export const CommunityGallery: React.FC = () => {
  const { navigate } = useApp();

  return (
    <section className="py-16 md:py-24 bg-[#FFF7F6] border-b-2 border-[#3D2B28]/15 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFAAA6] text-white font-mono text-xs font-bold mb-3 border border-[#3D2B28] shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#FBE174]" />
              <span>THE HAPPY POTTERS GALLERY</span>
            </div>
            <h2 className="font-serif-display text-4xl sm:text-6xl font-black text-[#3D2B28] tracking-tight">
              MADE BY US. LOVED BY YOU.
            </h2>
            <p className="font-hand text-2xl text-[#FA7B93] font-bold mt-1">
              "Customer creations & studio hall of fame."
            </p>
          </div>

          <button
            onClick={() => navigate('community')}
            className="self-start md:self-auto px-6 py-3 rounded-full bg-[#FFFBF8] text-[#3D2B28] font-bold text-xs sm:text-sm border-2 border-[#3D2B28] hover:bg-[#F9D342] transition-all shadow-[3px_3px_0px_#3D2B28] flex items-center gap-2"
          >
            <span>SEE FULL HALL OF FAME</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Community Gallery Grid with Organic Shapes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMMUNITY_CREATIONS.map((post) => (
            <div
              key={post.id}
              className={`p-4 rounded-3xl border-2 border-[#3D2B28] bg-[#FFFBF8] shadow-[3px_3px_0px_#3D2B28] flex flex-col justify-between hover:-translate-y-1 transition-all group`}
            >
              <div>
                {/* Organic Shaped Image Frame */}
                <div className={`overflow-hidden aspect-square ${post.shapeClass} border border-[#3D2B28]/20 mb-4 bg-[#FFEAE5] relative`}>
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2.5 left-2.5 bg-white text-[#3D2B28] px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold border border-[#3D2B28]">
                    {post.handle}
                  </div>
                </div>

                <h4 className="font-serif-display text-base font-bold text-[#3D2B28]">
                  {post.title}
                </h4>

                <p className="font-hand text-sm text-[#7A635E] mt-1 leading-snug">
                  "{post.caption}"
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#3D2B28]/10 flex items-center justify-between text-xs text-[#8C6D66]">
                <span className="font-mono text-[10px] bg-[#FFF0F2] px-2 py-0.5 rounded border border-[#3D2B28]/20">
                  {post.workshopAttended || 'Custom Piece'}
                </span>
                <span className="flex items-center gap-1 font-bold text-[#FA7B93]">
                  <Heart className="w-3.5 h-3.5 fill-current" /> {post.likes}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
