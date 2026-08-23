import React from 'react';
import { useApp } from '../context/AppContext';
import { WORKSHOPS, REVIEWS } from '../data/mockData';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Sparkles, 
  ArrowLeft, 
  CheckCircle2, 
  Flame, 
  Coffee,
  HelpCircle,
  ShieldCheck,
  Star
} from 'lucide-react';

export const WorkshopDetailView: React.FC = () => {
  const { 
    selectedWorkshopId, 
    formatPrice, 
    setBookingWorkshop, 
    setIsBookingModalOpen, 
    navigate 
  } = useApp();

  const workshop = WORKSHOPS.find(w => w.id === selectedWorkshopId) || WORKSHOPS[0];

  const handleOpenBooking = () => {
    setBookingWorkshop(workshop);
    setIsBookingModalOpen(true);
  };

  return (
    <div className="py-10 md:py-16 bg-[#FFF7F6] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <button
          onClick={() => navigate('workshops')}
          className="mb-8 inline-flex items-center gap-2 text-xs font-bold font-mono text-[#5A4540] hover:text-[#FA7B93] bg-[#FFFBF8] px-4 py-2 rounded-full border border-[#3D2B28] shadow-[2px_2px_0px_#3D2B28] transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO ALL WORKSHOPS</span>
        </button>

        {/* Hero Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          
          {/* Left: Gallery & Syllabus */}
          <div className="lg:col-span-7 space-y-8">
            <div className="aspect-[16/9] rounded-3xl overflow-hidden border-2 border-[#3D2B28] shadow-[5px_5px_0px_#3D2B28] bg-white">
              <img
                src={workshop.images[0]}
                alt={workshop.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Description & Overview */}
            <div className="bg-[#FFFBF8] p-6 sm:p-8 rounded-3xl border-2 border-[#3D2B28] shadow-[4px_4px_0px_#3D2B28]">
              <h2 className="font-serif-display text-2xl font-black text-[#3D2B28] mb-3">
                ABOUT THIS WORKSHOP
              </h2>
              <p className="text-sm sm:text-base text-[#5A4540] font-medium leading-relaxed mb-6">
                {workshop.description}
              </p>

              {/* What's included */}
              <h3 className="font-serif-display text-lg font-black text-[#3D2B28] mb-3">
                WHAT’S INCLUDED IN YOUR PASS:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
                {workshop.materialsIncluded.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-[#5A4540] font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#7BC88F] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* What to bring */}
              <h3 className="font-serif-display text-lg font-black text-[#3D2B28] mb-3">
                WHAT TO BRING:
              </h3>
              <div className="space-y-1.5 text-xs text-[#6D534E] font-medium">
                {workshop.whatToBring.map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FA7B93]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Instructor Bio Box */}
            <div className="bg-[#FFFBF8] p-6 rounded-3xl border-2 border-[#3D2B28] flex gap-5 items-center">
              <img
                src={workshop.instructor.avatar}
                alt={workshop.instructor.name}
                className="w-16 h-16 rounded-full border-2 border-[#3D2B28] object-cover shrink-0"
              />
              <div>
                <span className="text-[11px] font-mono font-bold text-[#FA7B93] uppercase">
                  LEAD STUDIO INSTRUCTOR
                </span>
                <h4 className="font-serif-display text-xl font-black text-[#3D2B28]">
                  {workshop.instructor.name}
                </h4>
                <p className="text-xs text-[#5A4540] mt-1 font-medium">
                  {workshop.instructor.bio}
                </p>
              </div>
            </div>

          </div>

          {/* Right: Booking Action Box */}
          <div className="lg:col-span-5 bg-[#FFFBF8] p-6 sm:p-8 rounded-3xl border-2 border-[#3D2B28] shadow-[5px_5px_0px_#3D2B28] space-y-6 sticky top-24">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#F9D342] text-[#3D2B28] border border-[#3D2B28]">
                  {workshop.difficulty.toUpperCase()}
                </span>
                
                <span className="text-xs font-mono font-bold text-[#FA7B93] bg-[#FFEAE5] px-2.5 py-0.5 rounded-full border border-[#3D2B28]">
                  {workshop.remainingSeats} seats available
                </span>
              </div>

              <h1 className="font-serif-display text-3xl font-black text-[#3D2B28]">
                {workshop.name}
              </h1>

              <p className="font-hand text-2xl text-[#FA7B93] font-bold mt-1">
                "{workshop.tagline}"
              </p>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-mono text-3xl font-black text-[#3D2B28]">
                  {formatPrice(workshop.price)}
                </span>
                <span className="text-xs text-[#8C6D66] font-bold">/ participant</span>
              </div>
            </div>

            {/* Quick Specs */}
            <div className="bg-white p-4 rounded-2xl border-2 border-[#3D2B28] space-y-3 text-xs text-[#5A4540] font-medium">
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#FA7B93]" />
                <div>
                  <strong className="text-[#3D2B28] block font-serif-display">Duration</strong>
                  {workshop.duration}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-[#FFB085]" />
                <div>
                  <strong className="text-[#3D2B28] block font-serif-display">Upcoming Dates</strong>
                  {workshop.availableDates.slice(0, 2).join(' • ')}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#7BC88F]" />
                <div>
                  <strong className="text-[#3D2B28] block font-serif-display">Studio Location</strong>
                  Lucky Charm Studio, Indiranagar, Bengaluru
                </div>
              </div>
            </div>

            <button
              onClick={handleOpenBooking}
              className="w-full py-4 rounded-full bg-[#FA7B93] text-white font-black text-sm border-2 border-[#3D2B28] hover:bg-[#F88D9E] hover:scale-105 active:scale-95 transition-all shadow-[3px_3px_0px_#3D2B28] flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#F9D342]" />
              <span>BOOK THIS WORKSHOP →</span>
            </button>

            <div className="text-center text-xs text-[#8C6D66] font-mono">
              Free rescheduling up to 48 hours before class
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
