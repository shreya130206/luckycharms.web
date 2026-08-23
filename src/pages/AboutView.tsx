import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, Heart, Coffee, Smile, ArrowRight, Flame, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { MakingProcessSection } from '../components/MakingProcessSection';
import { WhyLuckyCharm } from '../components/WhyLuckyCharm';

export const AboutView: React.FC = () => {
  const { navigate } = useApp();

  const coreBeliefs = [
    {
      title: "Handmade > Mass-produced",
      desc: "Objects made by human hands have a soul, a warmth, and a story that factory molds could never replicate.",
      emoji: "🖐️",
      bg: "bg-[#FFEAE5]"
    },
    {
      title: "Imperfection is character",
      desc: "A slight wobble, a gentle thumb indent, an organic glaze drip — these aren't flaws, they're signatures of authenticity.",
      emoji: "✨",
      bg: "bg-[#FFF3D6]"
    },
    {
      title: "Creativity belongs to everyone",
      desc: "You don't need a fine arts degree to experience the therapeutic joy of sinking your hands into wet clay.",
      emoji: "🎨",
      bg: "bg-[#EBF7EE]"
    },
    {
      title: "Everyday rituals matter",
      desc: "Your morning coffee or evening tea is a moment of pause. It deserves a cup made with intention and love.",
      emoji: "☕️",
      bg: "bg-[#FFE6D9]"
    }
  ];

  return (
    <div className="py-12 md:py-20 bg-[#FFF7F6] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FA7B93] text-white font-mono text-xs font-bold mb-4 border border-[#3D2B28] shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#F9D342]" />
            <span>THE LUCKY CHARM STORY</span>
          </div>
          <h1 className="font-serif-display text-4xl sm:text-6xl md:text-7xl font-black text-[#3D2B28] tracking-tight leading-tight">
            WE BELIEVE EVERYDAY THINGS <br className="hidden sm:inline" />
            <span className="text-[#FA7B93] underline decoration-[#F9D342] decoration-wavy">SHOULD MAKE YOU SMILE.</span>
          </h1>
          <p className="font-hand text-2xl sm:text-3xl text-[#FA7B93] font-bold mt-3">
            "A little luck, shaped in clay."
          </p>
        </div>

        {/* Narrative & Visual Collage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          
          <div className="lg:col-span-6 space-y-5 text-base sm:text-lg text-[#5A4540] font-medium leading-relaxed">
            <p className="text-xl sm:text-2xl font-bold text-[#3D2B28] font-serif-display">
              Lucky Charm began in a sunny little corner with a simple belief:
            </p>
            <p>
              That handmade objects carry a kind of warmth machines just can’t replicate.
            </p>
            <p>
              We started shaping clay because we wanted mugs that felt good to hold, plates that made everyday meals feel special and curious little ceramic objects that made people smile when they walked past them.
            </p>
            <p className="p-4 bg-white rounded-2xl border-2 border-[#3D2B28] shadow-[3px_3px_0px_#FA7B93] font-bold text-[#3D2B28]">
              Today, Lucky Charm is both a ceramic shop and a creative workshop studio — a place where you can find pieces made by hand, or roll up your sleeves and make something yourself.
            </p>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden border-2 border-[#3D2B28] shadow-[6px_6px_0px_#3D2B28] bg-white">
              <img
                src="https://images.openai.com/static-rsc-4/4puq1lKIEQINPLDIsDpUDMSVTX_yWMf8qCwRyGToQTMBrMvCBpe7fr9GeB23V_tMYlmYeg48gTWYkRQomqpOLU1BFq9ofGIZbsa4JrOBCfcdwfVsTLyjoKNGjp7rW4uQlz3PaNUIA0XZf4-WdB4PhLaRgdOVSzPJkAJNZFR78-C7alqor4K2lscwPBf9CNJf?purpose=fullsize"
                alt="Lucky Charm Pottery Studio"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-4 bg-[#F9D342] text-[#3D2B28] px-4 py-2 rounded-2xl border-2 border-[#3D2B28] font-hand text-xl font-bold rotate-3 shadow-[3px_3px_0px_#3D2B28]">
              Indiranagar Studio 🍀
            </div>
          </div>

        </div>

        {/* 3 Core Pillars: What We Make / What We Teach / What We Believe */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          
          <div className="bg-[#FFFBF8] p-8 sm:p-10 rounded-3xl border-2 border-[#3D2B28] shadow-[5px_5px_0px_#3D2B28] flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFAAA6] text-white font-mono text-xs font-bold mb-4 border border-[#3D2B28]">
                <span>01</span>
                <span>✦</span>
                <span>COLLECTIONS</span>
              </div>
              <h2 className="font-serif-display text-3xl font-black text-[#3D2B28] mb-4">
                WHAT WE MAKE
              </h2>
              <p className="text-base text-[#5A4540] font-medium leading-relaxed mb-4">
                Handmade ceramics for your everyday life. Mugs, bowls, vases, planters and strange little clay objects. Made in small batches, glazed by hand and designed to be loved for a very long time.
              </p>
            </div>
            <button
              onClick={() => navigate('shop')}
              className="self-start px-6 py-3 rounded-full bg-[#FA7B93] text-white font-bold text-xs sm:text-sm border-2 border-[#3D2B28] shadow-[2px_2px_0px_#3D2B28] hover:bg-[#F88D9E] transition-all inline-flex items-center gap-2"
            >
              <span>EXPLORE SHOP</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-[#FFFBF8] p-8 sm:p-10 rounded-3xl border-2 border-[#3D2B28] shadow-[5px_5px_0px_#3D2B28] flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7BC88F] text-white font-mono text-xs font-bold mb-4 border border-[#3D2B28]">
                <span>02</span>
                <span>✦</span>
                <span>POTTERY SESSIONS</span>
              </div>
              <h2 className="font-serif-display text-3xl font-black text-[#3D2B28] mb-4">
                WHAT WE TEACH
              </h2>
              <p className="text-base text-[#5A4540] font-medium leading-relaxed mb-4">
                Workshops designed for real people. No gatekeeping. No complicated jargon. Just friendly, hands-on guidance to help you discover the joy of making something from scratch.
              </p>
            </div>
            <button
              onClick={() => navigate('workshops')}
              className="self-start px-6 py-3 rounded-full bg-[#7BC88F] text-white font-bold text-xs sm:text-sm border-2 border-[#3D2B28] shadow-[2px_2px_0px_#3D2B28] hover:bg-[#68B87C] transition-all inline-flex items-center gap-2"
            >
              <span>VIEW WORKSHOPS</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* What We Believe Section */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif-display text-3xl sm:text-5xl font-black text-[#3D2B28]">
              WHAT WE BELIEVE
            </h2>
            <p className="text-sm sm:text-base text-[#6D534E] mt-2 font-medium">
              The four principles that guide every lump of clay in our studio.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreBeliefs.map((belief) => (
              <div
                key={belief.title}
                className={`p-6 rounded-3xl border-2 border-[#3D2B28] ${belief.bg} shadow-[4px_4px_0px_#3D2B28] flex flex-col justify-between`}
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white border-2 border-[#3D2B28] flex items-center justify-center text-2xl mb-4 shadow-[2px_2px_0px_#3D2B28]">
                    {belief.emoji}
                  </div>
                  <h3 className="font-serif-display text-xl font-black text-[#3D2B28] mb-2">
                    {belief.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5A4540] font-medium leading-relaxed">
                    {belief.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* The Making Process */}
        <MakingProcessSection />

        {/* Come Say Hi Studio Callout */}
        <div className="mt-20 bg-[#FFFBF8] p-8 sm:p-12 rounded-3xl border-2 border-[#3D2B28] shadow-[6px_6px_0px_#FA7B93] text-center max-w-3xl mx-auto">
          <span className="text-3xl mb-2 block">🍀</span>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-black text-[#3D2B28] mb-3">
            COME SAY HI.
          </h2>
          <p className="text-sm sm:text-base text-[#5A4540] font-medium max-w-md mx-auto mb-6">
            Visit us at our Indiranagar studio to browse finished pieces, smell fresh wet clay, or say hello to the potters!
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigate('contact')}
              className="px-7 py-3.5 rounded-full bg-[#FA7B93] text-white font-bold text-sm border-2 border-[#3D2B28] shadow-[3px_3px_0px_#3D2B28] hover:bg-[#F88D9E] transition-all"
            >
              VISIT THE STUDIO →
            </button>
            <button
              onClick={() => navigate('workshops')}
              className="px-7 py-3.5 rounded-full bg-[#F9D342] text-[#3D2B28] font-bold text-sm border-2 border-[#3D2B28] shadow-[3px_3px_0px_#3D2B28] hover:bg-[#FBE174] transition-all"
            >
              BOOK A SESSION →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
