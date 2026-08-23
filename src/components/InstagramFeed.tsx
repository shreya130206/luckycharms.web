import React from 'react';
import { INSTAGRAM_POSTS } from '../data/mockData';
import { Instagram, Heart, MessageCircle, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const InstagramFeed: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-[#FFF7F6] border-b-2 border-[#3D2B28]/15 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFAAA6] text-white font-mono text-xs font-bold mb-3 border border-[#3D2B28] shadow-xs">
            <Instagram className="w-3.5 h-3.5 text-[#F9D342]" />
            <span>@LUCKYCHARMPOTTERY</span>
          </div>
          <h2 className="font-serif-display text-3xl sm:text-5xl md:text-6xl font-black text-[#3D2B28] tracking-tight">
            SHOW US YOUR LUCKY CHARM.
          </h2>
          <div className="text-sm sm:text-base text-[#5A4540] font-medium mt-3 space-y-1">
            <p>Made something with us? Styled something from us? Put a tiny flower in it and became emotionally attached?</p>
            <p className="font-bold text-[#3D2B28]">We want to see it.</p>
            <p className="font-hand text-xl sm:text-2xl text-[#FA7B93] font-bold pt-1">
              Tag <span className="underline decoration-[#7BC88F]">@luckycharmpottery</span> and join our little corner of the internet.
            </p>
          </div>
        </div>

        {/* 8-Grid Social Photos */}
        <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-4">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden border-2 border-[#3D2B28] shadow-[3px_3px_0px_#3D2B28] bg-white block"
            >
              <img
                src={post.image}
                alt="Instagram post"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-[#3D2B28]/85 text-[#FFFBF8] p-3 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-xs">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#F9D342]">
                  <span className="flex items-center gap-1">
                    <Heart className="w-3 h-3 fill-current text-[#FA7B93]" /> {post.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-3 h-3" /> {post.comments}
                  </span>
                </div>
                <p className="line-clamp-3 text-[11px] font-medium text-white/90 leading-tight">
                  {post.caption}
                </p>
                <div className="flex items-center justify-center text-[#FFAAA6] font-bold text-[10px] tracking-wider uppercase">
                  VIEW ON IG ↗
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#FA7B93] text-white font-black text-sm border-2 border-[#3D2B28] hover:bg-[#F88D9E] hover:scale-105 active:scale-95 transition-all shadow-[4px_4px_0px_#3D2B28]"
          >
            <Instagram className="w-4 h-4" />
            <span>FOLLOW ALONG →</span>
          </a>
        </div>

      </div>
    </section>
  );
};
