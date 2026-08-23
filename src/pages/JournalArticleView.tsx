import React from 'react';
import { useApp } from '../context/AppContext';
import { JOURNAL_ARTICLES } from '../data/mockData';
import { ArrowLeft, Clock, Calendar, User, Share2, Sparkles, Heart } from 'lucide-react';

export const JournalArticleView: React.FC = () => {
  const { selectedArticleId, navigate, triggerConfetti } = useApp();
  const article = JOURNAL_ARTICLES.find(a => a.id === selectedArticleId) || JOURNAL_ARTICLES[0];

  return (
    <div className="py-10 md:py-16 bg-[#FAF6EE] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back link */}
        <button
          onClick={() => navigate('journal')}
          className="mb-8 inline-flex items-center gap-2 text-xs font-bold font-mono text-[#555555] hover:text-[#222222] bg-[#FFF8E8] px-4 py-2 rounded-full border border-[#222222] shadow-[2px_2px_0px_#222222]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO JOURNAL</span>
        </button>

        {/* Article Container */}
        <article className="bg-[#FFF8E8] p-6 sm:p-12 md:p-16 rounded-[48px_24px_50px_28px] border-3 border-[#222222] shadow-[8px_8px_0px_#222222]">
          
          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-mono font-bold bg-[#F05A78] text-white px-3 py-1 rounded-full border border-[#222222]">
              {article.category.toUpperCase()}
            </span>
            <span className="text-xs font-mono text-[#777777] flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> {article.date}
            </span>
            <span className="text-xs font-mono text-[#777777] flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {article.readTime}
            </span>
          </div>

          <h1 className="font-serif-display text-3xl sm:text-5xl font-black text-[#222222] tracking-tight leading-tight mb-6">
            {article.title}
          </h1>

          <p className="font-hand text-2xl text-[#E94468] font-bold mb-8">
            "{article.excerpt}"
          </p>

          {/* Cover image */}
          <div className="aspect-[16/9] rounded-3xl overflow-hidden border-2 border-[#222222] mb-10 bg-white">
            <img
              src={article.coverImage}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Author Byline */}
          <div className="flex items-center justify-between border-b-2 border-[#222222] pb-6 mb-8 text-xs font-mono text-[#666666]">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#F5C84C] flex items-center justify-center font-bold text-[#222222] border border-[#222222]">
                ✍️
              </div>
              <span>Written by <strong className="text-[#222222]">{article.author}</strong></span>
            </div>

            <button
              onClick={() => {
                navigator.clipboard?.writeText(window.location.href);
                triggerConfetti();
              }}
              className="flex items-center gap-1.5 hover:text-[#F05A78] transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share Article</span>
            </button>
          </div>

          {/* Article Text Content */}
          <div className="space-y-6 text-sm sm:text-base text-[#333333] leading-relaxed">
            <p>
              In our fast-paced modern reality filled with sleek glass rectangles and pristine matte-black appliances, our hands crave tactile irregularity. We spend eight to twelve hours a day touching frictionless Gorilla Glass, swiping across pixels that feel completely identical regardless of whether we’re viewing a spreadsheet or a sunset.
            </p>

            <blockquote className="bg-[#FAF6EE] p-6 rounded-2xl border-l-4 border-[#F05A78] font-hand text-2xl text-[#222222] font-bold my-6">
              "Perfection in functional objects is sterile. When a ceramic mug has a gentle thumb-groove pinched into its stoneware body, it communicates intimacy."
            </blockquote>

            <p>
              When wet clay is centered on the wheel head, it resists. It wobbles. It responds directly to the pulse in your palms and the exact pressure of your knuckles. If your mind is distracted by notifications or morning anxiety, the clay notices immediately and flares outwards into a chaotic bowl shape.
            </p>

            <h3 className="font-serif-display text-2xl font-bold text-[#222222] pt-4">
              The Chemistry of the Unpredictable
            </h3>

            <p>
              Inside our Skutt kilns at 1220°C (Cone 6), magic and chaotic mineral physics take over. Cobalt oxides melt into vibrant deep blues, copper turns into rich spearmints, and ash glazes crystallize in microscopic fractal ripples that can never be replicated by an industrial assembly machine.
            </p>

            <p>
              That is the founding principle of OOF! Clay Club. We make objects with pulse, personality, and human soul. Next time you take a sip from your wonky mug, remember that you’re holding a tiny piece of earth that survived 2000 degrees of raw heat just to hold your morning beverage.
            </p>
          </div>

          {/* Bottom Next Step */}
          <div className="mt-12 pt-8 border-t-2 border-[#222222] flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={() => navigate('shop')}
              className="px-6 py-3 rounded-full bg-[#F05A78] text-white font-bold text-xs sm:text-sm border-2 border-[#222222] shadow-[3px_3px_0px_#222222]"
            >
              BROWSE OUR CERAMICS →
            </button>

            <button
              onClick={() => navigate('workshops')}
              className="px-6 py-3 rounded-full bg-[#F5C84C] text-[#222222] font-bold text-xs sm:text-sm border-2 border-[#222222]"
            >
              BOOK A STUDIO SESSION →
            </button>
          </div>

        </article>

      </div>
    </div>
  );
};
