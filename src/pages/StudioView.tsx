import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, MapPin, Clock, Coffee, Flame, Shield, ArrowRight, Check } from 'lucide-react';

export const StudioView: React.FC = () => {
  const { navigate } = useApp();

  const studioPasses = [
    {
      name: "Day Drop-In Pass",
      price: "₹1,200",
      duration: "4 Hours Studio Time",
      desc: "Perfect for independent potters who know how to center and throw without supervision.",
      includes: ["Wheel access", "Tool kit", "Reclaim clay", "Iced coffee refills"],
      badge: "POPULAR"
    },
    {
      name: "Monthly Clay Membership",
      price: "₹6,500",
      duration: "Unlimited Monthly Access",
      desc: "Your second home. Dedicated shelf space, kiln firing discount, and 24/7 keycode access.",
      includes: ["Personal storage shelf", "15kg Stoneware clay", "Free bisque & glaze firings", "10% off guest passes"],
      badge: "SERIOUS POTTERS"
    },
    {
      name: "Private Studio Takeover",
      price: "₹18,000",
      duration: "3-Hour Private Event",
      desc: "Host birthdays, brand offsites, or family reunions with our entire studio and instructor.",
      includes: ["Up to 12 people", "Dedicated pottery master", "Custom music playlist", "Ceramics glazed & shipped"],
      badge: "EVENTS"
    }
  ];

  return (
    <div className="py-12 md:py-20 bg-[#FAF6EE] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#78C9D9] text-[#222222] font-mono text-xs font-bold mb-3 border border-[#222222] sticker-shadow">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SANCTUARY OF UNBORING CLAY</span>
          </div>
          <h1 className="font-serif-display text-4xl sm:text-6xl font-black text-[#222222] tracking-tight">
            THE PHYSICAL STUDIO.
          </h1>
          <p className="font-hand text-2xl text-[#E94468] font-bold mt-1">
            "12th Main Road, Indiranagar, Bengaluru."
          </p>
        </div>

        {/* Studio Gallery Montage */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="rounded-[30px_16px_36px_20px] overflow-hidden border-2 border-[#3D2B28] shadow-[5px_5px_0px_#3D2B28] aspect-[4/3] bg-white">
            <img
              src="https://images.openai.com/static-rsc-4/BM-2q4ppFEB6NN17i-O-ixfPV_-kmCvAIzCWbeErGh_jio2WBprxiBR6gY79Ew1ji0Mwj0k4f7rYefxMRrcK5MqfJLM99-hheYWuEu6_dCCz9-cPnDwz1QTCep2HeiKfYzUqrUUEJKsEVxN8bYflK-29_Rmh-0jTlNI2Oe4NMw86XkhWQLgzr53bAWyp17yx?purpose=fullsize"
              alt="Shimpo wheels in studio"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="rounded-[20px_36px_18px_32px] overflow-hidden border-2 border-[#3D2B28] shadow-[5px_5px_0px_#3D2B28] aspect-[4/3] bg-white">
            <img
              src="https://images.openai.com/static-rsc-4/4puq1lKIEQINPLDIsDpUDMSVTX_yWMf8qCwRyGToQTMBrMvCBpe7fr9GeB23V_tMYlmYeg48gTWYkRQomqpOLU1BFq9ofGIZbsa4JrOBCfcdwfVsTLyjoKNGjp7rW4uQlz3PaNUIA0XZf4-WdB4PhLaRgdOVSzPJkAJNZFR78-C7alqor4K2lscwPBf9CNJf?purpose=fullsize"
              alt="Ceramic shelves"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="rounded-[36px_20px_28px_40px] overflow-hidden border-2 border-[#3D2B28] shadow-[5px_5px_0px_#3D2B28] aspect-[4/3] bg-white">
            <img
              src="https://images.openai.com/static-rsc-4/3WUzusiKG6Ra7brsCa9qqqy5x7M-ySefX87Hrq2NdKPESacaviCFdn3mfar3I4sWpGOY1dTfrCGuBHa_fD7AdZYeFDf3KzN921LtOH4jCn3W4-cmjp58wo_XvUZsxkuAuvZJOjwikUuUfASGbhgtRK8MITNmt1ZfFkgljXwhvv2EKx8b_JrA3V-m0N_iJrpg?purpose=fullsize"
              alt="Glazes and kiln wares"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Studio Hours & Specs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          
          <div className="lg:col-span-6 bg-[#FFF8E8] p-8 rounded-[36px_20px_40px_24px] border-3 border-[#222222] shadow-[6px_6px_0px_#222222]">
            <h2 className="font-serif-display text-2xl font-black text-[#222222] mb-4">
              STUDIO AMENITIES & SPECS
            </h2>
            <div className="space-y-4 text-sm text-[#444444]">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#F5C84C] flex items-center justify-center font-bold text-xs border border-[#222222] flex-shrink-0">
                  🏺
                </div>
                <div>
                  <strong className="text-[#222222] block font-serif-display">8x Japanese Shimpo Whisper Wheels</strong>
                  Silent direct-drive pottery wheels capable of handling up to 20kg clay center weight.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#F05A78] text-white flex items-center justify-center font-bold text-xs border border-[#222222] flex-shrink-0">
                  🔥
                </div>
                <div>
                  <strong className="text-[#222222] block font-serif-display">2x Skutt Cone 6 Kilns</strong>
                  Fired twice weekly at 1220°C for fully vitrified, food-safe stoneware and porcelain.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#78C9D9] flex items-center justify-center font-bold text-xs border border-[#222222] flex-shrink-0">
                  🎨
                </div>
                <div>
                  <strong className="text-[#222222] block font-serif-display">30+ Proprietary Studio Glazes</strong>
                  From 'Bubblegum Satin' to 'Moody Spearmint', lead-free and non-toxic formulas.
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#FAF6EE] p-8 rounded-[36px_20px_40px_24px] border-3 border-[#222222] shadow-[6px_6px_0px_#222222] flex flex-col justify-between">
            <div>
              <h2 className="font-serif-display text-2xl font-black text-[#222222] mb-4">
                LOCATION & OPEN HOURS
              </h2>
              <div className="space-y-3 text-sm text-[#444444] mb-6">
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#F05A78]" />
                  <span>#418, 12th Main Rd, HAL 2nd Stage, Indiranagar, Bengaluru, KA 560038</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#78C9D9]" />
                  <span>Wednesday – Sunday: 11:00 AM – 8:00 PM (Closed Mon & Tue for deep clean)</span>
                </p>
                <p className="flex items-center gap-2">
                  <Coffee className="w-4 h-4 text-[#F5C84C]" />
                  <span>Fresh South Indian filter coffee & iced chamomile always brewing.</span>
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate('contact')}
              className="w-full py-3.5 rounded-full bg-[#222222] text-[#FFF8E8] font-bold text-sm border-2 border-[#222222] hover:bg-[#F05A78] transition-colors flex items-center justify-center gap-2"
            >
              <span>GET DIRECTIONS & PARKING INFO →</span>
            </button>
          </div>

        </div>

        {/* Studio Memberships & Passes */}
        <div>
          <h2 className="font-serif-display text-3xl font-black text-[#222222] text-center mb-10">
            STUDIO PASSES & INDEPENDENT TIME
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {studioPasses.map((pass) => (
              <div
                key={pass.name}
                className="bg-[#FFF8E8] p-6 rounded-3xl border-3 border-[#222222] shadow-[5px_5px_0px_#222222] flex flex-col justify-between hover:shadow-[7px_7px_0px_#F05A78] transition-all"
              >
                <div>
                  <span className="text-[10px] font-mono font-bold bg-[#F5C84C] text-[#222222] px-2.5 py-0.5 rounded-full border border-[#222222]">
                    {pass.badge}
                  </span>
                  <h3 className="font-serif-display text-xl font-bold text-[#222222] mt-2">
                    {pass.name}
                  </h3>
                  <div className="font-mono text-2xl font-black text-[#F05A78] my-2">
                    {pass.price} <span className="text-xs font-normal text-[#666666]">/ {pass.duration}</span>
                  </div>
                  <p className="text-xs text-[#555555] mb-4">
                    {pass.desc}
                  </p>

                  <div className="space-y-1.5 text-xs text-[#333333] mb-6">
                    {pass.includes.map((inc, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#7FBF72]" />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => navigate('contact')}
                  className="w-full py-2.5 rounded-full bg-[#222222] text-white font-bold text-xs border border-[#222222] hover:bg-[#F05A78] transition-colors"
                >
                  APPLY FOR PASS →
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
