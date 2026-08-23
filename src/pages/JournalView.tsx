import React from 'react';
import { JOURNAL_ARTICLES } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { Sparkles, ArrowRight, Clock } from 'lucide-react';

export const JournalView: React.FC = () => {
  const { navigate } = useApp();

  return (
    <div className="py-12 md:py-20 bg-[#FFF7F6] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FA7B93] text-white font-mono text-xs font-bold mb-4 border border-[#3D2B28] shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#F9D342]" />
            <span>STUDIO STORIES & CLAY LOGS</span>
          </div>
          <h1 className="font-serif-display text-4xl sm:text-6xl md:text-7xl font-black text-[#3D2B28] tracking-tight leading-tight">
            THE LUCKY JOURNAL.
          </h1>
          <p className="text-base sm:text-lg text-[#5A4540] font-medium mt-3 max-w-2xl mx-auto leading-relaxed">
            Behind the scenes at Lucky Charm, pottery care guides, and thoughts on making everyday life a little more playful.
          </p>
        </div>

        {/* Lead Featured Article */}
        {JOURNAL_ARTICLES.length > 0 && (
          <div 
            onClick={() => navigate('journal-article', JOURNAL_ARTICLES[0].id)}
            className="bg-[#FFFBF8] p-6 sm:p-10 rounded-3xl border-2 border-[#3D2B28] shadow-[6px_6px_0px_#3D2B28] cursor-pointer hover:shadow-[8px_8px_0px_#FA7B93] transition-all grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16 group"
          >
            <div className="lg:col-span-6 aspect-[16/10] rounded-2xl overflow-hidden border-2 border-[#3D2B28] bg-[#FFEAE5]">
              <img
                src={JOURNAL_ARTICLES[0].coverImage}
                alt={JOURNAL_ARTICLES[0].title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold bg-[#FA7B93] text-white px-3 py-1 rounded-full border border-[#3D2B28]">
                  {JOURNAL_ARTICLES[0].category.toUpperCase()}
                </span>
                <span className="text-xs font-mono text-[#8C6D66] font-bold">
                  {JOURNAL_ARTICLES[0].readTime} • {JOURNAL_ARTICLES[0].date}
                </span>
              </div>

              <h2 className="font-serif-display text-3xl sm:text-4xl font-black text-[#3D2B28] group-hover:text-[#FA7B93] transition-colors leading-tight">
                {JOURNAL_ARTICLES[0].title}
              </h2>

              <p className="text-sm sm:text-base text-[#5A4540] font-medium leading-relaxed">
                {JOURNAL_ARTICLES[0].excerpt}
              </p>

              <div className="pt-4 flex items-center justify-between border-t border-[#3D2B28]/15">
                <span className="text-xs font-bold text-[#3D2B28]">
                  By {JOURNAL_ARTICLES[0].author}
                </span>
                <span className="font-hand text-xl font-bold text-[#FA7B93] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Read Story <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Grid of Other Articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {JOURNAL_ARTICLES.slice(1).map((art) => (
            <div
              key={art.id}
              onClick={() => navigate('journal-article', art.id)}
              className="bg-[#FFFBF8] p-6 rounded-3xl border-2 border-[#3D2B28] shadow-[4px_4px_0px_#3D2B28] cursor-pointer hover:shadow-[6px_6px_0px_#FA7B93] hover:-translate-y-1 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="aspect-[16/10] rounded-2xl overflow-hidden border-2 border-[#3D2B28] mb-5 bg-[#FFEAE5]">
                  <img
                    src={art.coverImage}
                    alt={art.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[11px] font-mono font-bold bg-[#F9D342] text-[#3D2B28] px-2.5 py-0.5 rounded-full border border-[#3D2B28]">
                    {art.category.toUpperCase()}
                  </span>
                  <span className="text-[11px] font-mono text-[#8C6D66] font-bold">
                    {art.readTime}
                  </span>
                </div>

                <h3 className="font-serif-display text-xl sm:text-2xl font-black text-[#3D2B28] group-hover:text-[#FA7B93] transition-colors mb-2 leading-snug">
                  {art.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#6D534E] leading-relaxed line-clamp-3 font-medium">
                  {art.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#3D2B28]/15 flex items-center justify-between text-xs font-bold text-[#FA7B93]">
                <span>Read article</span>
                <span>→</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
