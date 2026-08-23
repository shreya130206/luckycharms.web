import React, { useState } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <section className="py-16 md:py-24 bg-[#FFFBF8] border-b-2 border-[#3D2B28]/15 relative overflow-hidden">
      {/* Background doodles */}
      <div className="absolute top-8 left-12 text-[#FFAAA6] text-3xl select-none pointer-events-none">
        ✿
      </div>
      <div className="absolute bottom-8 right-12 text-[#7BC88F] text-4xl select-none pointer-events-none">
        🍀
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFAAA6] text-white font-mono text-xs font-bold mb-3 border border-[#3D2B28] shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#F9D342]" />
            <span>VIP CLAY DISPATCH</span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-5xl md:text-6xl font-black text-[#3D2B28] tracking-tight">
            JOIN THE LUCKY CLUB ✦
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-[#5A4540] font-medium mt-3 max-w-lg mx-auto">
            Get first dibs on new drops, workshop dates, studio news and the occasional piece of clay-related nonsense.
          </p>

          {subscribed ? (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mt-8 p-6 bg-[#EBF7EE] border-2 border-[#3D2B28] rounded-3xl max-w-md mx-auto shadow-[4px_4px_0px_#3D2B28]"
            >
              <div className="flex items-center justify-center gap-2 text-[#7BC88F] text-2xl font-bold mb-1">
                <CheckCircle2 className="w-7 h-7 text-[#7BC88F]" />
                <span className="font-serif-display text-2xl text-[#3D2B28] font-black">LUCKY YOU! ♡</span>
              </div>
              <p className="text-xs sm:text-sm text-[#5A4540] font-medium">
                You're in the Lucky Club! Keep an eye on your inbox for studio secrets and first dibs on upcoming drops.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="flex-1 px-5 py-3.5 rounded-full bg-white border-2 border-[#3D2B28] text-sm text-[#3D2B28] placeholder-[#A08882] focus:outline-hidden focus:border-[#FA7B93] shadow-[3px_3px_0px_#3D2B28]"
                />
                <button
                  type="submit"
                  className="px-7 py-3.5 rounded-full bg-[#FA7B93] text-white font-black text-sm border-2 border-[#3D2B28] hover:bg-[#F88D9E] hover:scale-105 active:scale-95 transition-all shadow-[3px_3px_0px_#3D2B28] whitespace-nowrap"
                >
                  JOIN THE CLUB
                </button>
              </div>

              <p className="mt-4 text-xs font-mono font-bold text-[#8C6D66]">
                No spam. Just good things.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
