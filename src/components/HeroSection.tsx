import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, ArrowRight, Heart, Smile } from 'lucide-react';
import { motion } from 'motion/react';

export const HeroSection: React.FC = () => {
  const { navigate } = useApp();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height, left, top } = currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    setMousePos({ x, y });
  };

  return (
    <section 
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#FFF7F6] pt-8 pb-16 md:pt-14 md:pb-24 border-b-2 border-[#3D2B28]/15"
    >
      {/* Background Starbursts & Flower Doodles */}
      <div className="absolute top-6 left-12 text-[#FFAAA6] text-3xl select-none pointer-events-none animate-pulse">
        ✦
      </div>
      <div className="absolute top-20 right-16 text-[#FFB085] text-4xl select-none pointer-events-none">
        ✧
      </div>
      <div className="absolute bottom-28 left-8 text-[#7BC88F] text-4xl select-none pointer-events-none">
        🍀
      </div>
      <div className="absolute bottom-16 right-20 text-[#FA7B93] text-5xl select-none pointer-events-none">
        ✦
      </div>
      
      {/* Cute Pastel Daisy in Corner */}
      <div className="absolute top-1/4 left-4 text-[#F9D342] text-4xl select-none pointer-events-none opacity-80 rotate-12">
        ✿
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Eyebrow Badge */}
        <div className="flex justify-center mb-6">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFBF8] text-[#3D2B28] border-2 border-[#3D2B28] font-mono text-xs font-bold tracking-wider sticker-shadow"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FA7B93]" />
            <span className="text-[#FA7B93] font-black">WELCOME TO LUCKY CHARM ✦</span>
          </motion.div>
        </div>

        {/* Main Editorial Collage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Polaroid with Washi Tape & Flower Sticker */}
          <motion.div 
            style={{
              transform: `translate(${mousePos.x * -18}px, ${mousePos.y * -18}px) rotate(-5deg)`
            }}
            className="hidden lg:block lg:col-span-3"
          >
            <div className="relative group cursor-pointer" onClick={() => navigate('shop')}>
              {/* Top Washi Tape */}
              <div className="absolute -top-3 left-1/3 w-16 h-6 bg-[#FFAAA6]/80 -rotate-6 z-20 border border-[#3D2B28]/20 shadow-xs" />
              
              <div className="bg-white p-3.5 pb-6 rounded-2xl border-2 border-[#3D2B28] shadow-[5px_5px_0px_#3D2B28] transform group-hover:rotate-1 transition-all">
                <div className="w-full aspect-[4/5] bg-[#FFEAE5] rounded-xl overflow-hidden border border-[#3D2B28]/20">
                  <img
                    src="https://images.openai.com/static-rsc-4/ldvy9VJrLFBkPlnYoaGchbCMgCfgGIdQ19_g4jZH_mDruzKWgV6omhCS7cEU7ePdqHcDwKa6u-zDPNHxLjrSjSrbmXinklgCwNKkOyo1TvtLopRongVZGwT39VxHWuib0eZC7SoF1ANU1cmqkR0fUzfoAZJxsMCn25FIfM3Jxkg-hibDTcxxJorFn-iSh93K?purpose=fullsize"
                    alt="Pastel Bow & Pillow Teacup Set"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="mt-3 text-center">
                  <span className="font-hand text-xl font-bold text-[#3D2B28]">
                    Pastel Teacups ♡
                  </span>
                </div>
              </div>

              {/* Daisy Sticker */}
              <div className="absolute -bottom-3 -right-2 bg-[#F9D342] text-[#3D2B28] w-9 h-9 rounded-full border-2 border-[#3D2B28] flex items-center justify-center font-bold text-sm shadow-[2px_2px_0px_#3D2B28] rotate-12">
                ✿
              </div>
            </div>
          </motion.div>

          {/* Center Main Hero Content */}
          <div className="lg:col-span-6 text-center">
            
            <div className="inline-block mb-3">
              <span className="font-hand text-3xl sm:text-5xl text-[#FA7B93] font-bold block -rotate-2">
                handmade & playful
              </span>
              <h1 className="font-serif-display text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.05] mt-2 text-[#3D2B28]">
                A LITTLE LUCK, <br className="hidden sm:inline" />
                <span className="text-[#FA7B93] underline decoration-[#F9D342] decoration-wavy">SHAPED IN CLAY.</span>
              </h1>
            </div>

            <p className="text-sm sm:text-base md:text-lg text-[#5A4540] max-w-lg mx-auto leading-relaxed mt-3 font-medium">
              Handmade ceramics, playful pottery and creative workshops for people who believe everyday things deserve a little more personality.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                id="hero-shop-btn"
                onClick={() => navigate('shop')}
                className="px-7 py-3.5 rounded-full bg-[#F9D342] text-[#3D2B28] font-black text-sm sm:text-base border-2 border-[#3D2B28] hover:bg-[#FBE174] hover:scale-105 active:scale-95 transition-all shadow-[4px_4px_0px_#3D2B28] flex items-center gap-2 group"
              >
                <span>SHOP CERAMICS</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-workshop-btn"
                onClick={() => navigate('workshops')}
                className="px-7 py-3.5 rounded-full bg-[#FA7B93] text-white font-black text-sm sm:text-base border-2 border-[#3D2B28] hover:bg-[#F88D9E] hover:scale-105 active:scale-95 transition-all shadow-[4px_4px_0px_#3D2B28] flex items-center gap-2"
              >
                <span>BOOK A WORKSHOP</span>
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              </button>
            </div>

            {/* Small supporting text */}
            <div className="mt-7 pt-5 border-t border-[#3D2B28]/15 text-xs sm:text-sm font-bold text-[#6D534E] flex items-center justify-center gap-2">
              <span>Handmade in small batches</span>
              <span>·</span>
              <span>Made with love</span>
              <span>·</span>
              <span>Slightly imperfect by design</span>
            </div>
          </div>

          {/* Right Polaroid with Tape & Flower */}
          <motion.div 
            style={{
              transform: `translate(${mousePos.x * 18}px, ${mousePos.y * 18}px) rotate(5deg)`
            }}
            className="hidden lg:block lg:col-span-3"
          >
            <div className="relative group cursor-pointer" onClick={() => navigate('workshops')}>
              {/* Top Washi Tape */}
              <div className="absolute -top-3 right-1/3 w-16 h-6 bg-[#7BC88F]/80 rotate-6 z-20 border border-[#3D2B28]/20 shadow-xs" />

              <div className="bg-white p-3.5 pb-6 rounded-2xl border-2 border-[#3D2B28] shadow-[5px_5px_0px_#3D2B28] transform group-hover:-rotate-1 transition-all">
                <div className="w-full aspect-[4/5] bg-[#FFF3D6] rounded-xl overflow-hidden border border-[#3D2B28]/20">
                  <img
                    src="https://images.openai.com/static-rsc-4/BM-2q4ppFEB6NN17i-O-ixfPV_-kmCvAIzCWbeErGh_jio2WBprxiBR6gY79Ew1ji0Mwj0k4f7rYefxMRrcK5MqfJLM99-hheYWuEu6_dCCz9-cPnDwz1QTCep2HeiKfYzUqrUUEJKsEVxN8bYflK-29_Rmh-0jTlNI2Oe4NMw86XkhWQLgzr53bAWyp17yx?purpose=fullsize"
                    alt="Studio Clay Workshop"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="mt-3 text-center">
                  <span className="font-hand text-xl font-bold text-[#3D2B28]">
                    Pottery Club 🍀
                  </span>
                </div>
              </div>

              {/* Tag Badge */}
              <div className="absolute -bottom-2 -left-2 bg-[#7BC88F] text-white text-[11px] font-mono font-bold px-2.5 py-1 rounded-full border-2 border-[#3D2B28] shadow-[2px_2px_0px_#3D2B28] -rotate-6">
                WORKSHOPS OPEN
              </div>
            </div>
          </motion.div>

        </div>

        {/* Mobile Collage Cards */}
        <div className="mt-10 grid grid-cols-2 gap-4 lg:hidden">
          <div 
            onClick={() => navigate('shop')}
            className="bg-white p-2.5 rounded-2xl border-2 border-[#3D2B28] shadow-[3px_3px_0px_#3D2B28] cursor-pointer"
          >
            <img 
              src="https://images.openai.com/static-rsc-4/ldvy9VJrLFBkPlnYoaGchbCMgCfgGIdQ19_g4jZH_mDruzKWgV6omhCS7cEU7ePdqHcDwKa6u-zDPNHxLjrSjSrbmXinklgCwNKkOyo1TvtLopRongVZGwT39VxHWuib0eZC7SoF1ANU1cmqkR0fUzfoAZJxsMCn25FIfM3Jxkg-hibDTcxxJorFn-iSh93K?purpose=fullsize" 
              alt="Pastel Bow & Pillow Teacup Set" 
              className="w-full h-36 object-cover rounded-xl mb-2"
            />
            <p className="font-hand text-base font-bold text-[#3D2B28] text-center">Pastel Teacups</p>
          </div>

          <div 
            onClick={() => navigate('workshops')}
            className="bg-white p-2.5 rounded-2xl border-2 border-[#3D2B28] shadow-[3px_3px_0px_#3D2B28] cursor-pointer"
          >
            <img 
              src="https://images.openai.com/static-rsc-4/BM-2q4ppFEB6NN17i-O-ixfPV_-kmCvAIzCWbeErGh_jio2WBprxiBR6gY79Ew1ji0Mwj0k4f7rYefxMRrcK5MqfJLM99-hheYWuEu6_dCCz9-cPnDwz1QTCep2HeiKfYzUqrUUEJKsEVxN8bYflK-29_Rmh-0jTlNI2Oe4NMw86XkhWQLgzr53bAWyp17yx?purpose=fullsize" 
              alt="Workshops" 
              className="w-full h-36 object-cover rounded-xl mb-2"
            />
            <p className="font-hand text-base font-bold text-[#3D2B28] text-center">Weekend Pottery</p>
          </div>
        </div>

      </div>

      {/* Scalloped Wavy Divider at bottom of Hero */}
      <div className="w-full overflow-hidden leading-none mt-8 -mb-16 md:-mb-24">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-10 md:h-16 text-[#FFB085]/30 fill-current">
          <path d="M0,0 C150,90 350,-40 500,60 C650,140 900,-20 1200,40 L1200,120 L0,120 Z"></path>
        </svg>
      </div>
    </section>
  );
};
