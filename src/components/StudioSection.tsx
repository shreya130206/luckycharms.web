import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, ArrowRight, MapPin, Users, Flame, Coffee } from 'lucide-react';

export const StudioSection: React.FC = () => {
  const { navigate } = useApp();

  return (
    <section className="py-16 md:py-24 bg-[#FFF7F6] border-b-2 border-[#3D2B28]/15 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Narrative */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFAAA6] text-white font-mono text-xs font-bold mb-3 border border-[#3D2B28] shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#FBE174]" />
              <span>THE PHYSICAL STUDIO • BENGALURU</span>
            </div>

            <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-black text-[#3D2B28] tracking-tight leading-tight">
              COME GET YOUR HANDS DIRTY.
            </h2>

            <p className="font-hand text-2xl sm:text-3xl text-[#FA7B93] font-bold mt-2 mb-4">
              "This isn’t just a shop. It’s a sweet, joyful studio."
            </p>

            <p className="text-xs sm:text-sm md:text-base text-[#6A524D] leading-relaxed mb-6">
              Tucked inside a sunlit loft in Indiranagar, Lucky Charm Clay Club is an open sanctuary for ceramic experiments, pastel glazes, and weekend pottery classes. We host 8 Japanese Shimpo wheels, electric Skutt kilns, over 30 custom glazes, and iced matcha on tap.
            </p>

            {/* Studio highlights */}
            <div className="grid grid-cols-2 gap-3.5 mb-8">
              <div className="bg-[#FFFBF8] p-3.5 rounded-2xl border border-[#3D2B28]/20 shadow-xs">
                <div className="flex items-center gap-2 font-bold text-xs sm:text-sm text-[#3D2B28]">
                  <Flame className="w-4 h-4 text-[#FA7B93]" />
                  <span>Cone 6 High-Fire</span>
                </div>
                <p className="text-[11px] text-[#7A635E] mt-0.5">Durable, food & dishwasher safe</p>
              </div>

              <div className="bg-[#FFFBF8] p-3.5 rounded-2xl border border-[#3D2B28]/20 shadow-xs">
                <div className="flex items-center gap-2 font-bold text-xs sm:text-sm text-[#3D2B28]">
                  <Coffee className="w-4 h-4 text-[#F9D342]" />
                  <span>Iced Brews & Tea</span>
                </div>
                <p className="text-[11px] text-[#7A635E] mt-0.5">Sweet fuel for creative potters</p>
              </div>

              <div className="bg-[#FFFBF8] p-3.5 rounded-2xl border border-[#3D2B28]/20 shadow-xs">
                <div className="flex items-center gap-2 font-bold text-xs sm:text-sm text-[#3D2B28]">
                  <Users className="w-4 h-4 text-[#FFAAA6]" />
                  <span>Small Batches</span>
                </div>
                <p className="text-[11px] text-[#7A635E] mt-0.5">Max 10 people per class</p>
              </div>

              <div className="bg-[#FFFBF8] p-3.5 rounded-2xl border border-[#3D2B28]/20 shadow-xs">
                <div className="flex items-center gap-2 font-bold text-xs sm:text-sm text-[#3D2B28]">
                  <MapPin className="w-4 h-4 text-[#D2C93A]" />
                  <span>Open Studio</span>
                </div>
                <p className="text-[11px] text-[#7A635E] mt-0.5">Wed–Sun 11 AM to 8 PM</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3.5">
              <button
                onClick={() => navigate('studio')}
                className="px-6 py-3 rounded-full bg-[#FA7B93] text-white font-bold text-xs sm:text-sm border-2 border-[#3D2B28] hover:bg-[#F88D9E] transition-all shadow-[3px_3px_0px_#3D2B28] flex items-center gap-2"
              >
                <span>EXPLORE STUDIO TOUR</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => navigate('workshops')}
                className="px-6 py-3 rounded-full bg-[#F9D342] text-[#3D2B28] font-bold text-xs sm:text-sm border-2 border-[#3D2B28] hover:bg-[#FBE174] transition-all shadow-[3px_3px_0px_#3D2B28]"
              >
                BOOK A SESSION →
              </button>
            </div>

          </div>

          {/* Right Collage of Real Studio Images */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4">
              
              <div className="space-y-4">
                <div className="rounded-[28px_14px_32px_18px] overflow-hidden border-2 border-[#3D2B28] shadow-[4px_4px_0px_#3D2B28] aspect-[3/4] bg-[#FFEAE5]">
                  <img
                    src="https://images.openai.com/static-rsc-4/BM-2q4ppFEB6NN17i-O-ixfPV_-kmCvAIzCWbeErGh_jio2WBprxiBR6gY79Ew1ji0Mwj0k4f7rYefxMRrcK5MqfJLM99-hheYWuEu6_dCCz9-cPnDwz1QTCep2HeiKfYzUqrUUEJKsEVxN8bYflK-29_Rmh-0jTlNI2Oe4NMw86XkhWQLgzr53bAWyp17yx?purpose=fullsize"
                    alt="Pottery hands on wheel"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="bg-[#FFAAA6] p-3 rounded-2xl border-2 border-[#3D2B28] text-center shadow-[2px_2px_0px_#3D2B28]">
                  <p className="font-hand text-base sm:text-lg font-bold text-white">"Rule #1: Joy First, Always"</p>
                </div>
              </div>

              <div className="space-y-4 pt-6">
                <div className="bg-[#F9D342] p-3 rounded-2xl border-2 border-[#3D2B28] text-center shadow-[2px_2px_0px_#3D2B28]">
                  <p className="font-hand text-base sm:text-lg font-bold text-[#3D2B28]">"Clay Therapy Every Weekend"</p>
                </div>
                <div className="rounded-[18px_32px_16px_28px] overflow-hidden border-2 border-[#3D2B28] shadow-[4px_4px_0px_#3D2B28] aspect-[3/4] bg-[#FFEAE5]">
                  <img
                    src="https://images.openai.com/static-rsc-4/4puq1lKIEQINPLDIsDpUDMSVTX_yWMf8qCwRyGToQTMBrMvCBpe7fr9GeB23V_tMYlmYeg48gTWYkRQomqpOLU1BFq9ofGIZbsa4JrOBCfcdwfVsTLyjoKNGjp7rW4uQlz3PaNUIA0XZf4-WdB4PhLaRgdOVSzPJkAJNZFR78-C7alqor4K2lscwPBf9CNJf?purpose=fullsize"
                    alt="Finished ceramics drying"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

            </div>

            {/* Sticker Badge in Corner */}
            <div className="absolute -bottom-3 -left-3 bg-[#FFB085] text-white px-3.5 py-1 rounded-full font-hand text-base font-bold border-2 border-[#3D2B28] -rotate-3 shadow-[2px_2px_0px_#3D2B28]">
              Est. with pastel love ✿
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
