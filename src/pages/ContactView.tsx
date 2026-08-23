import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, MapPin, Mail, Phone, Clock, Send, CheckCircle2, Instagram } from 'lucide-react';

export const ContactView: React.FC = () => {
  const { triggerConfetti } = useApp();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Question',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    triggerConfetti();
  };

  const faqs = [
    {
      q: "Can I drop by the studio to browse pieces?",
      a: "Yes! Our studio shop is open Wednesday through Sunday from 11:00 AM to 8:00 PM. You can touch, hold and shop all our latest finished ceramics in person."
    },
    {
      q: "Do you ship ceramics safely?",
      a: "Yes! Every single ceramic is packed using 100% plastic-free recyclable honeycomb paper cushioning. If anything gets damaged in transit, we replace it immediately for free."
    },
    {
      q: "Are the ceramics food, microwave and dishwasher safe?",
      a: "Yes! All functional tableware is high-fired to Cone 6 (1220°C) stoneware with certified non-toxic, lead-free food glazes."
    },
    {
      q: "Can I book a private clay session for my friends or team?",
      a: "Absolutely! We host private birthday parties, team offsites, hen dos and family gatherings. Drop us a message below or email hello@luckycharmpottery.com."
    }
  ];

  return (
    <div className="py-12 md:py-20 bg-[#FFF7F6] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FA7B93] text-white font-mono text-xs font-bold mb-4 border border-[#3D2B28] shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#F9D342]" />
            <span>SAY HELLO TO LUCKY CHARM</span>
          </div>
          <h1 className="font-serif-display text-4xl sm:text-6xl md:text-7xl font-black text-[#3D2B28] tracking-tight leading-tight">
            WE'D LOVE TO <br className="hidden sm:inline" />
            <span className="text-[#FA7B93] underline decoration-[#F9D342] decoration-wavy">HEAR FROM YOU.</span>
          </h1>
          <div className="text-base sm:text-lg text-[#5A4540] font-medium mt-4 max-w-xl mx-auto space-y-1">
            <p>Got a question about an order? Want to ask about workshops or private events?</p>
            <p>Looking for a custom ceramic piece?</p>
            <p className="font-hand text-xl sm:text-2xl text-[#FA7B93] font-bold pt-1">
              "Or just want to tell us your favourite mug broke and you need emotional support?"
            </p>
          </div>
        </div>

        {/* Contact info and Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20">
          
          {/* Left Info */}
          <div className="lg:col-span-5 bg-[#FFFBF8] p-8 rounded-3xl border-2 border-[#3D2B28] shadow-[5px_5px_0px_#3D2B28] space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🍀</span>
              <h2 className="font-serif-display text-2xl font-black text-[#3D2B28]">
                STUDIO & SHOP
              </h2>
            </div>

            <div className="space-y-4 text-sm text-[#5A4540] font-medium">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#FA7B93] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#3D2B28] block font-serif-display text-base">Studio Address</strong>
                  #418, 12th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560038
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#FFB085] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#3D2B28] block font-serif-display text-base">Email Us</strong>
                  <a href="mailto:hello@luckycharmpottery.com" className="text-[#FA7B93] font-bold hover:underline">
                    hello@luckycharmpottery.com
                  </a>
                  <span className="block text-xs text-[#8C6D66] mt-0.5">We reply within 24 hours</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#F9D342] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#3D2B28] block font-serif-display text-base">Studio Hours</strong>
                  Wednesday – Sunday: 11:00 AM – 8:00 PM<br />
                  <span className="text-xs text-[#8C6D66] font-mono">(Closed Monday & Tuesday for kiln firings)</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Instagram className="w-5 h-5 text-[#7BC88F] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#3D2B28] block font-serif-display text-base">Instagram</strong>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-[#7BC88F] font-bold hover:underline">
                    @luckycharmpottery
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#3D2B28]/15 bg-[#FFEAE5] p-4 rounded-2xl border border-[#3D2B28]/20 text-xs text-[#5A4540]">
              <span className="font-bold text-[#3D2B28] block mb-1">🐾 Furry Friends Welcome!</span>
              Dogs and friendly pets are 100% welcome in our shop and garden patio as long as they don't snack on wet clay.
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 bg-[#FFFBF8] p-8 rounded-3xl border-2 border-[#3D2B28] shadow-[5px_5px_0px_#3D2B28]">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-serif-display text-2xl font-black text-[#3D2B28] mb-4">
                  SEND US A NOTE
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-bold text-[#3D2B28] mb-1.5 uppercase">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Maya Sharma"
                      className="w-full px-4 py-3 rounded-2xl bg-white border-2 border-[#3D2B28] text-sm text-[#3D2B28] placeholder-[#A08882] focus:outline-hidden focus:border-[#FA7B93]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold text-[#3D2B28] mb-1.5 uppercase">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="maya@example.com"
                      className="w-full px-4 py-3 rounded-2xl bg-white border-2 border-[#3D2B28] text-sm text-[#3D2B28] placeholder-[#A08882] focus:outline-hidden focus:border-[#FA7B93]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-[#3D2B28] mb-1.5 uppercase">
                    Subject
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-white border-2 border-[#3D2B28] text-sm text-[#3D2B28] focus:outline-hidden focus:border-[#FA7B93]"
                  >
                    <option value="General Question">General Question</option>
                    <option value="Workshop Booking">Workshop Booking & Private Events</option>
                    <option value="Order Status">Order Status & Tracking</option>
                    <option value="Custom Ceramic Piece">Custom Ceramic Piece Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-[#3D2B28] mb-1.5 uppercase">
                    Your Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us what you're thinking about..."
                    className="w-full px-4 py-3 rounded-2xl bg-white border-2 border-[#3D2B28] text-sm text-[#3D2B28] placeholder-[#A08882] focus:outline-hidden focus:border-[#FA7B93]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-full bg-[#FA7B93] text-white font-black text-sm border-2 border-[#3D2B28] hover:bg-[#F88D9E] hover:scale-[1.01] active:scale-98 transition-all shadow-[3px_3px_0px_#3D2B28] flex items-center justify-center gap-2"
                >
                  <span>SEND NOTE TO STUDIO</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#EBF7EE] border-2 border-[#3D2B28] text-[#7BC88F] flex items-center justify-center mx-auto text-3xl shadow-[3px_3px_0px_#3D2B28]">
                  🍀
                </div>
                <h3 className="font-serif-display text-3xl font-black text-[#3D2B28]">
                  NOTE RECEIVED! ♡
                </h3>
                <p className="text-sm text-[#5A4540] max-w-sm mx-auto font-medium">
                  Thanks for reaching out! We've received your note and one of our potters will get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full bg-[#F9D342] text-[#3D2B28] font-bold text-xs border-2 border-[#3D2B28] shadow-[2px_2px_0px_#3D2B28]"
                >
                  Send another message
                </button>
              </div>
            )}
          </div>

        </div>

        {/* FAQs */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-serif-display text-3xl sm:text-4xl font-black text-[#3D2B28]">
              COMMON STUDIO QUESTIONS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="bg-[#FFFBF8] p-6 rounded-3xl border-2 border-[#3D2B28] shadow-[3px_3px_0px_#3D2B28]"
              >
                <h4 className="font-serif-display text-lg font-black text-[#3D2B28] mb-2">
                  {faq.q}
                </h4>
                <p className="text-xs sm:text-sm text-[#5A4540] leading-relaxed font-medium">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
