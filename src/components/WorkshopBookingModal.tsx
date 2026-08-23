import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Calendar, 
  Clock, 
  Users, 
  MapPin, 
  Sparkles, 
  ShieldCheck, 
  CreditCard, 
  Smartphone, 
  Building2,
  Download,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { WORKSHOPS } from '../data/mockData';
import { Workshop, BookingDetails } from '../types';

export const WorkshopBookingModal: React.FC = () => {
  const { 
    isBookingModalOpen, 
    setIsBookingModalOpen, 
    bookingWorkshop, 
    setBookingWorkshop,
    formatPrice, 
    triggerConfetti,
    addBooking 
  } = useApp();

  const workshop: Workshop = bookingWorkshop || WORKSHOPS[0];

  const [selectedDate, setSelectedDate] = useState<string>(workshop.availableDates[0] || 'Sat, 29 Aug');
  const [selectedTime, setSelectedTime] = useState<string>(workshop.availableTimes[0] || '11:00 AM - 1:30 PM');
  const [participants, setParticipants] = useState<number>(1);
  const [step, setStep] = useState<'details' | 'confirmed'>('details');

  const [formData, setFormData] = useState({
    name: 'Pooja Hegde',
    email: 'pooja.hegde@example.com',
    phone: '+91 99887 76655',
    specialRequests: 'Excited! First time trying ceramics.',
    paymentMethod: 'upi' as 'upi' | 'card' | 'netbanking'
  });

  const [confirmedDetails, setConfirmedDetails] = useState<BookingDetails | null>(null);

  useEffect(() => {
    if (bookingWorkshop) {
      setSelectedDate(bookingWorkshop.availableDates[0]);
      setSelectedTime(bookingWorkshop.availableTimes[0]);
    }
  }, [bookingWorkshop]);

  const totalPrice = workshop.price * participants;

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const newBooking: BookingDetails = {
      bookingId: `CLAY-${Math.floor(100000 + Math.random() * 900000)}`,
      workshop,
      date: selectedDate,
      time: selectedTime,
      participants,
      totalPrice,
      customerName: formData.name,
      customerEmail: formData.email,
      customerPhone: formData.phone,
      specialRequests: formData.specialRequests,
      paymentMethod: formData.paymentMethod,
      bookedAt: new Date().toISOString()
    };

    setConfirmedDetails(newBooking);
    addBooking(newBooking);
    setStep('confirmed');
    triggerConfetti();
  };

  const handleDownloadCalendar = () => {
    if (!confirmedDetails) return;
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//OOF Clay Club//Pottery Workshop//EN
BEGIN:VEVENT
SUMMARY:OOF! Studio Workshop: ${confirmedDetails.workshop.name}
DESCRIPTION:Hands-on pottery session with ${confirmedDetails.workshop.instructor.name}. Location: ${confirmedDetails.workshop.location}
LOCATION:${confirmedDetails.workshop.location}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `oof-workshop-${confirmedDetails.bookingId}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerConfetti();
  };

  const handleClose = () => {
    setIsBookingModalOpen(false);
    setStep('details');
  };

  return (
    <AnimatePresence>
      {isBookingModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
          />

          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative w-full max-w-2xl bg-[#FFF8E8] rounded-3xl border-3 border-[#222222] shadow-2xl overflow-hidden my-8 z-10 max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b-2 border-[#222222] bg-[#F5C84C] flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#F05A78] text-white flex items-center justify-center font-bold text-sm border border-[#222222]">
                  ✿
                </div>
                <div>
                  <h3 className="font-serif-display text-xl font-black text-[#222222]">
                    {step === 'details' ? 'GRAB YOUR SPOT (WORKSHOP BOOKING)' : 'SEAT CONFIRMED!'}
                  </h3>
                  <p className="text-xs font-mono text-[#444444]">
                    {workshop.name} • Indiranagar Studio
                  </p>
                </div>
              </div>

              <button
                onClick={handleClose}
                className="p-2 rounded-full border-2 border-[#222222] bg-[#FFF8E8] hover:bg-[#F05A78] hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1">
              {step === 'details' ? (
                <form onSubmit={handleConfirmBooking} className="space-y-6">
                  
                  {/* Workshop Summary Card */}
                  <div className="bg-[#FAF6EE] p-4 rounded-2xl border-2 border-[#222222] flex gap-4 items-center">
                    <img
                      src={workshop.images[0]}
                      alt={workshop.name}
                      className="w-20 h-20 rounded-xl object-cover border border-[#222222]"
                    />
                    <div>
                      <h4 className="font-serif-display text-base font-bold text-[#222222]">
                        {workshop.name}
                      </h4>
                      <p className="text-xs text-[#666666] font-mono mt-0.5">
                        Instructor: {workshop.instructor.name} ({workshop.instructor.role})
                      </p>
                      <div className="flex items-center gap-2 mt-1.5 text-xs font-bold text-[#F05A78]">
                        <span>{formatPrice(workshop.price)} per person</span>
                        <span>•</span>
                        <span>{workshop.duration}</span>
                      </div>
                    </div>
                  </div>

                  {/* 1. Date Selection */}
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-[#222222] mb-2 flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-[#F05A78]" />
                      <span>1. Select Available Date</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {workshop.availableDates.map((date) => (
                        <button
                          key={date}
                          type="button"
                          onClick={() => setSelectedDate(date)}
                          className={`p-2.5 rounded-xl border-2 border-[#222222] text-xs font-bold transition-all ${
                            selectedDate === date
                              ? 'bg-[#F05A78] text-white shadow-[2px_2px_0px_#222222]'
                              : 'bg-white text-[#222222] hover:bg-[#FAF6EE]'
                          }`}
                        >
                          {date}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 2. Time Slot Selection */}
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-[#222222] mb-2 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#78C9D9]" />
                      <span>2. Select Time Slot</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {workshop.availableTimes.map((time) => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setSelectedTime(time)}
                          className={`p-2.5 rounded-xl border-2 border-[#222222] text-xs font-bold transition-all ${
                            selectedTime === time
                              ? 'bg-[#78C9D9] text-[#222222] shadow-[2px_2px_0px_#222222]'
                              : 'bg-white text-[#222222] hover:bg-[#FAF6EE]'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 3. Number of Participants */}
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-[#222222] mb-2 flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-[#7FBF72]" />
                      <span>3. Number of Potters</span>
                    </label>
                    <div className="flex items-center gap-3">
                      {[1, 2, 3, 4].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setParticipants(num)}
                          className={`w-12 h-12 rounded-2xl border-2 border-[#222222] font-mono text-sm font-bold flex items-center justify-center transition-all ${
                            participants === num
                              ? 'bg-[#222222] text-[#FFF8E8] shadow-[2px_2px_0px_#F5C84C]'
                              : 'bg-white text-[#222222] hover:bg-[#FAF6EE]'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                      <span className="text-xs text-[#666666] font-mono">
                        (Remaining seats: {workshop.remainingSeats})
                      </span>
                    </div>
                  </div>

                  {/* 4. Attendee Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="font-bold text-[#444444] block mb-1">Your Full Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full p-2.5 rounded-xl border-2 border-[#222222] bg-white focus:ring-2 focus:ring-[#F05A78]"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-[#444444] block mb-1">Phone (For studio gate entry)</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full p-2.5 rounded-xl border-2 border-[#222222] bg-white focus:ring-2 focus:ring-[#F05A78]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="font-bold text-[#444444] block mb-1">Email (For Ticket & Calendar Invite)</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full p-2.5 rounded-xl border-2 border-[#222222] bg-white focus:ring-2 focus:ring-[#F05A78]"
                      />
                    </div>
                  </div>

                  {/* 5. Payment Selection */}
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-[#222222] mb-2">
                      5. Payment Method
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, paymentMethod: 'upi' })}
                        className={`p-2.5 rounded-xl border-2 border-[#222222] text-xs font-bold flex flex-col items-center gap-1 ${
                          formData.paymentMethod === 'upi' ? 'bg-[#F05A78] text-white' : 'bg-white text-[#222222]'
                        }`}
                      >
                        <Smartphone className="w-4 h-4" />
                        <span>UPI</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, paymentMethod: 'card' })}
                        className={`p-2.5 rounded-xl border-2 border-[#222222] text-xs font-bold flex flex-col items-center gap-1 ${
                          formData.paymentMethod === 'card' ? 'bg-[#F05A78] text-white' : 'bg-white text-[#222222]'
                        }`}
                      >
                        <CreditCard className="w-4 h-4" />
                        <span>Card</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, paymentMethod: 'netbanking' })}
                        className={`p-2.5 rounded-xl border-2 border-[#222222] text-xs font-bold flex flex-col items-center gap-1 ${
                          formData.paymentMethod === 'netbanking' ? 'bg-[#F05A78] text-white' : 'bg-white text-[#222222]'
                        }`}
                      >
                        <Building2 className="w-4 h-4" />
                        <span>NetBanking</span>
                      </button>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-bold text-sm text-[#222222]">Total ({participants} {participants === 1 ? 'person' : 'people'}):</span>
                      <span className="font-mono text-2xl font-black text-[#F05A78]">{formatPrice(totalPrice)}</span>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 rounded-full bg-[#F05A78] text-white font-bold text-base border-3 border-[#222222] hover:bg-[#E94468] hover:scale-[1.01] active:scale-98 transition-all shadow-[4px_4px_0px_#222222] flex items-center justify-center gap-2"
                    >
                      <ShieldCheck className="w-5 h-5" />
                      <span>RESERVE SPOT • {formatPrice(totalPrice)}</span>
                    </button>
                  </div>

                </form>
              ) : (
                <div className="text-center py-6 space-y-6">
                  <div className="w-20 h-20 rounded-full bg-[#78C9D9] text-[#222222] mx-auto flex items-center justify-center text-4xl border-3 border-[#222222] shadow-[4px_4px_0px_#222222] animate-bounce">
                    🎉
                  </div>

                  <div>
                    <span className="text-xs font-mono font-bold bg-[#F5C84C] text-[#222222] px-3 py-1 rounded-full border border-[#222222]">
                      PASS ID: #{confirmedDetails?.bookingId}
                    </span>
                    <h3 className="font-serif-display text-3xl sm:text-4xl font-black text-[#222222] mt-3">
                      YOU’RE COMING TO PLAY WITH CLAY!
                    </h3>
                    <p className="font-hand text-2xl text-[#E94468] font-bold mt-1">
                      "We’ve set aside your clay slab & iced coffee."
                    </p>
                  </div>

                  {/* Pass Ticket */}
                  <div className="bg-[#FAF6EE] p-5 rounded-2xl border-2 border-[#222222] text-left text-xs space-y-2.5 max-w-md mx-auto shadow-[3px_3px_0px_#222222]">
                    <div className="flex justify-between">
                      <span className="text-[#666666]">Workshop:</span>
                      <span className="font-bold text-[#222222]">{workshop.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#666666]">Date & Time:</span>
                      <span className="font-bold text-[#222222]">{selectedDate} ({selectedTime})</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#666666]">Participants:</span>
                      <span className="font-bold text-[#222222]">{participants} Potter(s)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#666666]">Studio Location:</span>
                      <span className="font-bold text-[#222222]">{workshop.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#666666]">Total Paid:</span>
                      <span className="font-mono font-black text-sm text-[#7FBF72]">{formatPrice(totalPrice)}</span>
                    </div>
                  </div>

                  {/* Add to Calendar & Action Buttons */}
                  <div className="flex flex-wrap justify-center gap-3">
                    <button
                      onClick={handleDownloadCalendar}
                      className="px-6 py-3 rounded-full bg-[#F5C84C] text-[#222222] font-bold text-xs sm:text-sm border-2 border-[#222222] hover:bg-[#FFD54F] transition-all flex items-center gap-2 shadow-[2px_2px_0px_#222222]"
                    >
                      <Download className="w-4 h-4" />
                      <span>ADD TO CALENDAR (.ICS)</span>
                    </button>

                    <button
                      onClick={handleClose}
                      className="px-6 py-3 rounded-full bg-[#222222] text-white font-bold text-xs sm:text-sm border-2 border-[#222222] hover:bg-[#F05A78] transition-colors"
                    >
                      DONE →
                    </button>
                  </div>
                </div>
              )}
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
