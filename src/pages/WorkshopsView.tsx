import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { WORKSHOPS } from '../data/mockData';
import { WorkshopQuiz } from '../components/WorkshopQuiz';
import { Sparkles, Calendar, Clock, MapPin, ArrowRight, Filter, Users, Flame, Coffee, Heart, CheckCircle2 } from 'lucide-react';
import { Workshop } from '../types';

export const WorkshopsView: React.FC = () => {
  const { formatPrice, navigate, setBookingWorkshop, setIsBookingModalOpen } = useApp();
  const [filterDifficulty, setFilterDifficulty] = useState<string>('all');

  const filteredWorkshops = WORKSHOPS.filter(w => {
    if (filterDifficulty !== 'all' && w.difficulty.toLowerCase() !== filterDifficulty.toLowerCase()) return false;
    return true;
  });

  const handleBookWorkshop = (w: Workshop) => {
    setBookingWorkshop(w);
    setIsBookingModalOpen(true);
  };

  const workshopFaqs = [
    {
      q: "Do I need experience?",
      a: "Not even a little bit. 90% of our workshop guests have never touched clay before. Our instructors guide you step-by-step with zero pressure."
    },
    {
      q: "What should I wear?",
      a: "Clothes you don't mind getting a little dusty. Clay washes out easily in water, but comfortable clothes, flat shoes, and trimmed nails are your best friends."
    },
    {
      q: "When do I get my pieces?",
      a: "Ceramics need time! After your workshop, your pieces need to slowly dry for a week, get bisque fired at 900°C, glazed by our team or you, and fired again at 1220°C. They'll be ready for pickup in 3–4 weeks."
    },
    {
      q: "Can I bring a friend or book a group?",
      a: "Of course! In fact, we encourage it. You can book multiple seats directly or reserve the entire studio for birthdays and team offsites."
    }
  ];

  return (
    <div className="py-12 md:py-20 bg-[#FFF7F6] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FA7B93] text-white font-mono text-xs font-bold mb-4 border border-[#3D2B28] shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#F9D342]" />
            <span>STUDIO POTTERY SESSIONS</span>
          </div>
          <h1 className="font-serif-display text-4xl sm:text-6xl md:text-7xl font-black text-[#3D2B28] tracking-tight leading-tight">
            YOUR HANDS. OUR CLAY. <br />
            <span className="text-[#FA7B93] underline decoration-[#F9D342] decoration-wavy">LET'S MAKE SOMETHING.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#5A4540] font-medium mt-4 max-w-2xl mx-auto leading-relaxed">
            Workshops for absolute beginners, curious hobbyists and anyone who wants to spend a few hours making something with their hands.
          </p>
        </div>

        {/* Studio Amenities Banner */}
        <div className="bg-[#FFFBF8] p-6 sm:p-8 rounded-3xl border-2 border-[#3D2B28] shadow-[5px_5px_0px_#3D2B28] mb-14 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <span className="text-3xl block mb-2">🏺</span>
            <p className="font-serif-display text-base font-black text-[#3D2B28]">8 Shimpo Whisper Wheels</p>
            <p className="text-xs text-[#7A635E] mt-0.5">Quiet, smooth studio pottery wheels</p>
          </div>
          <div>
            <span className="text-3xl block mb-2">☕️</span>
            <p className="font-serif-display text-base font-black text-[#3D2B28]">Chai & Cold Brew</p>
            <p className="text-xs text-[#7A635E] mt-0.5">Complimentary studio beverages</p>
          </div>
          <div>
            <span className="text-3xl block mb-2">🎨</span>
            <p className="font-serif-display text-base font-black text-[#3D2B28]">20+ Pastel Glazes</p>
            <p className="text-xs text-[#7A635E] mt-0.5">Food-safe, microwave & dishwasher safe</p>
          </div>
          <div>
            <span className="text-3xl block mb-2">🔥</span>
            <p className="font-serif-display text-base font-black text-[#3D2B28]">Firing & Glazing Included</p>
            <p className="text-xs text-[#7A635E] mt-0.5">Ready to collect in 3–4 weeks</p>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-[#8C6D66] uppercase">EXPERIENCE:</span>
            {['all', 'beginner', 'intermediate', 'all levels'].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setFilterDifficulty(lvl)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold border-2 border-[#3D2B28] uppercase transition-all ${
                  filterDifficulty === lvl
                    ? 'bg-[#FA7B93] text-white shadow-[2px_2px_0px_#3D2B28]'
                    : 'bg-[#FFFBF8] text-[#3D2B28] hover:bg-[#FFB085]/20'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          <span className="text-xs font-mono text-[#8C6D66] font-bold">
            Showing {filteredWorkshops.length} studio workshops
          </span>
        </div>

        {/* 6 Workshop Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {filteredWorkshops.map((w, idx) => (
            <div
              key={w.id}
              className="bg-[#FFFBF8] p-6 sm:p-7 rounded-3xl border-2 border-[#3D2B28] shadow-[5px_5px_0px_#3D2B28] flex flex-col justify-between hover:shadow-[7px_7px_0px_#FA7B93] hover:-translate-y-1 transition-all group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border border-[#3D2B28] bg-[#F9D342] text-[#3D2B28]">
                    {w.difficulty.toUpperCase()}
                  </span>
                  
                  <span className="text-xs font-mono font-bold text-[#FA7B93] bg-[#FFEAE5] px-2.5 py-0.5 rounded-full border border-[#3D2B28]">
                    {w.remainingSeats} spots left
                  </span>
                </div>

                {/* Image */}
                <div 
                  onClick={() => navigate('workshop-detail', w.id)}
                  className="cursor-pointer overflow-hidden aspect-[16/10] rounded-2xl border-2 border-[#3D2B28] mb-4 bg-[#FFEAE5] relative"
                >
                  <img
                    src={w.images[0]}
                    alt={w.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-2.5 left-2.5 bg-[#FFFBF8]/95 backdrop-blur-xs text-[#3D2B28] px-2.5 py-0.5 rounded-full font-mono text-[11px] font-bold border border-[#3D2B28] flex items-center gap-1 shadow-xs">
                    <Clock className="w-3 h-3 text-[#FA7B93]" />
                    <span>{w.duration}</span>
                  </div>
                </div>

                <h3 
                  onClick={() => navigate('workshop-detail', w.id)}
                  className="font-serif-display text-2xl font-black text-[#3D2B28] cursor-pointer hover:text-[#FA7B93] transition-colors leading-snug"
                >
                  {w.name}
                </h3>

                <p className="font-hand text-lg text-[#FA7B93] font-bold mt-1 mb-2">
                  "{w.tagline}"
                </p>

                <p className="text-xs sm:text-sm text-[#6D534E] leading-relaxed mb-4">
                  {w.description}
                </p>

                <div className="bg-[#FFF0F2] p-3 rounded-xl border border-[#3D2B28]/15 text-xs font-mono flex items-center justify-between text-[#3D2B28] mb-4">
                  <div className="flex items-center gap-1.5 font-bold">
                    <Calendar className="w-3.5 h-3.5 text-[#FA7B93]" />
                    <span>{w.availableDates[0]}</span>
                  </div>
                  <span className="text-[#8C6D66] font-bold">{w.availableTimes[0]}</span>
                </div>
              </div>

              <div>
                <div className="pt-4 border-t border-[#3D2B28]/15 flex items-center justify-between gap-3 mb-4">
                  <div>
                    <span className="text-[10px] font-mono text-[#8C6D66] uppercase block">Price / Person</span>
                    <span className="font-serif-display text-2xl font-black text-[#3D2B28]">
                      {formatPrice(w.price)}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-[#7BC88F]">All materials included</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => navigate('workshop-detail', w.id)}
                    className="py-2.5 px-3 rounded-full bg-[#FFFBF8] text-[#3D2B28] font-bold text-xs border border-[#3D2B28] hover:bg-[#FFEAE5] transition-all text-center"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => handleBookWorkshop(w)}
                    className="py-2.5 px-3 rounded-full bg-[#FA7B93] text-white font-black text-xs border border-[#3D2B28] hover:bg-[#F88D9E] transition-all shadow-[2px_2px_0px_#3D2B28] text-center"
                  >
                    BOOK SEATS →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Workshop Quiz Interactive Element */}
        <WorkshopQuiz />

        {/* Workshop FAQs Section */}
        <div className="mt-20 max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-serif-display text-3xl sm:text-4xl font-black text-[#3D2B28]">
              WORKSHOP QUESTIONS? WE'VE GOT ANSWERS.
            </h2>
          </div>

          <div className="space-y-4">
            {workshopFaqs.map((faq) => (
              <div
                key={faq.q}
                className="bg-[#FFFBF8] p-6 rounded-2xl border-2 border-[#3D2B28] shadow-[3px_3px_0px_#3D2B28]"
              >
                <h4 className="font-serif-display text-lg font-black text-[#3D2B28] mb-2 flex items-center gap-2">
                  <span className="text-[#FA7B93]">Q:</span>
                  <span>{faq.q}</span>
                </h4>
                <p className="text-xs sm:text-sm text-[#5A4540] leading-relaxed pl-6 font-medium">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>

          {/* Private Events Callout */}
          <div className="mt-12 bg-[#F9D342] p-8 rounded-3xl border-2 border-[#3D2B28] shadow-[5px_5px_0px_#3D2B28] flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="font-mono text-xs font-bold text-[#3D2B28] uppercase tracking-wider block mb-1">
                PRIVATE EVENTS & CELEBRATIONS
              </span>
              <h3 className="font-serif-display text-2xl sm:text-3xl font-black text-[#3D2B28]">
                Host Your Private Clay Party
              </h3>
              <p className="text-xs sm:text-sm text-[#5A4540] font-medium mt-1 max-w-lg">
                Birthdays, team offsites, hen dos or creative get-togethers. Book the entire studio with dedicated instructors, playlist controls, and drinks.
              </p>
            </div>

            <button
              onClick={() => navigate('contact')}
              className="px-7 py-3.5 rounded-full bg-[#3D2B28] text-white font-black text-xs sm:text-sm hover:bg-[#FA7B93] transition-all whitespace-nowrap shadow-[3px_3px_0px_#FFFBF8]"
            >
              ENQUIRE PRIVATE PARTY →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
