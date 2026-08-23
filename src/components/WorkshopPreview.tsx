import React from 'react';
import { useApp } from '../context/AppContext';
import { WORKSHOPS } from '../data/mockData';
import { Sparkles, Calendar, ArrowRight, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export const WorkshopPreview: React.FC = () => {
  const { formatPrice, navigate, setBookingWorkshop, setIsBookingModalOpen } = useApp();

  const handleBookNow = (workshop: typeof WORKSHOPS[0]) => {
    setBookingWorkshop(workshop);
    setIsBookingModalOpen(true);
  };

  return (
    <section className="py-16 md:py-24 bg-[#FFF7F6] border-b-2 border-[#3D2B28]/15 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFAAA6] text-white font-mono text-xs font-bold mb-3 border border-[#3D2B28] shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#F9D342]" />
            <span>POTTERY SESSIONS & WORKSHOPS</span>
          </div>
          <h2 className="font-serif-display text-3xl sm:text-5xl md:text-6xl font-black text-[#3D2B28] tracking-tight leading-tight">
            YOUR HANDS. OUR CLAY. <br />
            <span className="text-[#FA7B93]">LET'S MAKE SOMETHING.</span>
          </h2>
          <div className="text-sm sm:text-base text-[#5A4540] mt-4 space-y-2 leading-relaxed">
            <p>You don't need to be an artist.</p>
            <p>You don't need to know what you're doing.</p>
            <p className="font-medium">You just need to show up with an open mind and clothes you don't mind getting a little messy.</p>
            <p className="text-[#3D2B28] font-bold">
              Our workshops are relaxed, beginner-friendly sessions where you can learn the basics of ceramics, make something with your own hands and have a ridiculously good time doing it.
            </p>
          </div>
        </div>

        {/* 6 Workshop Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {WORKSHOPS.map((workshop, idx) => (
            <motion.div
              key={workshop.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="p-6 rounded-3xl border-2 border-[#3D2B28] bg-[#FFFBF8] shadow-[4px_4px_0px_#3D2B28] hover:shadow-[6px_6px_0px_#FA7B93] hover:-translate-y-1 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border border-[#3D2B28] bg-[#F9D342] text-[#3D2B28]">
                    {workshop.difficulty}
                  </span>
                  
                  <span className="text-xs font-mono font-bold text-[#FA7B93] bg-[#FFEAE5] px-2 py-0.5 rounded-full border border-[#3D2B28]">
                    {workshop.remainingSeats} spots left
                  </span>
                </div>

                {/* Workshop Image */}
                <div 
                  onClick={() => navigate('workshop-detail', workshop.id)}
                  className="cursor-pointer overflow-hidden aspect-[16/10] rounded-2xl border-2 border-[#3D2B28] mb-4 bg-[#FFEAE5] relative"
                >
                  <img
                    src={workshop.images[0]}
                    alt={workshop.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-2.5 left-2.5 bg-[#FFFBF8]/95 backdrop-blur-xs text-[#3D2B28] px-2.5 py-0.5 rounded-full font-mono text-[11px] font-bold border border-[#3D2B28] flex items-center gap-1 shadow-xs">
                    <Clock className="w-3 h-3 text-[#FA7B93]" />
                    <span>{workshop.duration}</span>
                  </div>
                </div>

                <h3 
                  onClick={() => navigate('workshop-detail', workshop.id)}
                  className="font-serif-display text-xl sm:text-2xl font-black text-[#3D2B28] cursor-pointer hover:text-[#FA7B93] transition-colors leading-snug"
                >
                  {workshop.name}
                </h3>

                <p className="font-hand text-lg text-[#FA7B93] font-bold mt-1 mb-2">
                  "{workshop.tagline}"
                </p>

                <p className="text-xs sm:text-sm text-[#6D534E] leading-relaxed line-clamp-3 mb-4">
                  {workshop.description}
                </p>
              </div>

              <div>
                <div className="pt-4 border-t border-[#3D2B28]/15 flex items-center justify-between gap-3 mb-4">
                  <div>
                    <span className="text-[10px] font-mono text-[#8C6D66] uppercase block">Price</span>
                    <span className="font-serif-display text-xl font-black text-[#3D2B28]">
                      {formatPrice(workshop.price)}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-[#8C6D66] uppercase block">Next Session</span>
                    <span className="text-xs font-bold text-[#3D2B28]">
                      {workshop.availableDates[0]}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => navigate('workshop-detail', workshop.id)}
                    className="py-2 px-3 rounded-full bg-[#FFFBF8] text-[#3D2B28] font-bold text-xs border border-[#3D2B28] hover:bg-[#FFEAE5] transition-all text-center"
                  >
                    Details
                  </button>
                  <button
                    onClick={() => handleBookNow(workshop)}
                    className="py-2 px-3 rounded-full bg-[#FA7B93] text-white font-black text-xs border border-[#3D2B28] hover:bg-[#F88D9E] transition-all shadow-[2px_2px_0px_#3D2B28] text-center"
                  >
                    BOOK NOW →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Explore Workshops Main CTA */}
        <div className="text-center">
          <button
            onClick={() => navigate('workshops')}
            className="px-8 py-3.5 rounded-full bg-[#3D2B28] text-white font-black text-sm sm:text-base border-2 border-[#3D2B28] hover:bg-[#FA7B93] hover:scale-105 active:scale-95 transition-all shadow-[4px_4px_0px_#FFAAA6] inline-flex items-center gap-2 group"
          >
            <span>EXPLORE WORKSHOPS</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};
