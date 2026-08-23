import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, ArrowRight, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export const BrandStorySection: React.FC = () => {
  const { navigate } = useApp();

  return (
    <section className="py-16 md:py-24 bg-[#FFF7F6] border-b-2 border-[#3D2B28]/15 relative overflow-hidden">
      {/* Decorative stars */}
      <div className="absolute top-12 right-12 text-[#FFAAA6] text-4xl select-none pointer-events-none">
        ✦
      </div>
      <div className="absolute bottom-12 left-12 text-[#F9D342] text-4xl select-none pointer-events-none">
        ✿
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Visual Collage */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative"
          >
            <div className="relative z-10 bg-white p-4 pb-8 rounded-3xl border-2 border-[#3D2B28] shadow-[6px_6px_0px_#3D2B28] -rotate-2 hover:rotate-0 transition-transform">
              <div className="aspect-square rounded-2xl overflow-hidden border border-[#3D2B28]/20 mb-4 bg-[#FFEAE5]">
                <img
                  src="https://images.openai.com/static-rsc-4/BM-2q4ppFEB6NN17i-O-ixfPV_-kmCvAIzCWbeErGh_jio2WBprxiBR6gY79Ew1ji0Mwj0k4f7rYefxMRrcK5MqfJLM99-hheYWuEu6_dCCz9-cPnDwz1QTCep2HeiKfYzUqrUUEJKsEVxN8bYflK-29_Rmh-0jTlNI2Oe4NMw86XkhWQLgzr53bAWyp17yx?purpose=fullsize"
                  alt="Lucky Charm Studio Clay Making"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-hand text-2xl font-bold text-[#3D2B28] text-center">
                Hands deep in mud since day one ✨
              </p>
            </div>

            {/* Floating Polaroid Offset */}
            <div className="absolute -bottom-8 -right-6 hidden sm:block w-48 bg-[#FFF3D6] p-3 pb-6 rounded-2xl border-2 border-[#3D2B28] shadow-[4px_4px_0px_#3D2B28] rotate-6 z-20">
              <img
                src="https://images.openai.com/static-rsc-4/ldvy9VJrLFBkPlnYoaGchbCMgCfgGIdQ19_g4jZH_mDruzKWgV6omhCS7cEU7ePdqHcDwKa6u-zDPNHxLjrSjSrbmXinklgCwNKkOyo1TvtLopRongVZGwT39VxHWuib0eZC7SoF1ANU1cmqkR0fUzfoAZJxsMCn25FIfM3Jxkg-hibDTcxxJorFn-iSh93K?purpose=fullsize"
                alt="Sweet Dreams Pillow Cup in kiln"
                className="w-full h-28 object-cover rounded-xl mb-2"
              />
              <p className="text-center font-mono text-[10px] font-bold text-[#3D2B28]">First batch 2024 ♡</p>
            </div>
          </motion.div>

          {/* Right Brand Story Text */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FA7B93] text-white font-mono text-xs font-bold mb-4 border border-[#3D2B28] shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#F9D342]" />
              <span>THE LUCKY CHARM STORY</span>
            </div>

            <h2 className="font-serif-display text-3xl sm:text-5xl md:text-6xl font-black text-[#3D2B28] tracking-tight leading-[1.1] mb-6">
              IT STARTED WITH A LUMP OF CLAY.
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#5A4540] font-medium leading-relaxed">
              <p className="text-lg sm:text-xl font-bold text-[#3D2B28]">
                Lucky Charm began with a simple idea: <br />
                <span className="text-[#FA7B93] font-serif-display text-xl sm:text-2xl">What if ordinary things could make you ridiculously happy?</span>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 pb-2">
                <div className="bg-white p-3 rounded-2xl border border-[#3D2B28]/20 flex items-center gap-2 shadow-xs">
                  <span className="text-lg">☕️</span>
                  <span className="text-xs font-bold text-[#3D2B28]">A mug could have a funny little handle.</span>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-[#3D2B28]/20 flex items-center gap-2 shadow-xs">
                  <span className="text-lg">🥣</span>
                  <span className="text-xs font-bold text-[#3D2B28]">A bowl could be slightly wonky.</span>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-[#3D2B28]/20 flex items-center gap-2 shadow-xs">
                  <span className="text-lg">🌸</span>
                  <span className="text-xs font-bold text-[#3D2B28]">A vase could look like it belonged in a cartoon.</span>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-[#3D2B28]/20 flex items-center gap-2 shadow-xs">
                  <span className="text-lg">🍽️</span>
                  <span className="text-xs font-bold text-[#3D2B28]">A plate could make Tuesday dinner feel like an occasion.</span>
                </div>
              </div>

              <p className="font-bold text-[#3D2B28]">
                So we started making them.
              </p>

              <p>
                Lucky Charm is our little corner of the world dedicated to handmade things, creative experiments and the belief that life doesn't have to be so serious all the time.
              </p>

              <p className="font-hand text-xl sm:text-2xl text-[#FA7B93] font-bold">
                Some pieces are colourful. Some are weird. Some are perfectly imperfect. But every single one is made with intention, curiosity and a little bit of charm.
              </p>
            </div>

            <div className="mt-8">
              <button
                onClick={() => navigate('about')}
                className="px-7 py-3.5 rounded-full bg-[#F9D342] text-[#3D2B28] font-black text-sm border-2 border-[#3D2B28] hover:bg-[#FBE174] hover:scale-105 active:scale-95 transition-all shadow-[4px_4px_0px_#3D2B28] inline-flex items-center gap-2 group"
              >
                <span>MEET LUCKY CHARM</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
