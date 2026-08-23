import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, Gift, Send, CheckCircle2, ShieldCheck } from 'lucide-react';

export const GiftCardsView: React.FC = () => {
  const { formatPrice, triggerConfetti } = useApp();
  const [selectedAmount, setSelectedAmount] = useState<number>(2500);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [cardTheme, setCardTheme] = useState<'pink' | 'yellow' | 'blue' | 'checker'>('pink');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('Hope you find something delightfully weird!');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const amounts = [1500, 2500, 5000, 10000];
  const finalAmount = customAmount ? Number(customAmount) : selectedAmount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    triggerConfetti();
  };

  return (
    <div className="py-12 md:py-20 bg-[#FAF6EE] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#F5C84C] text-[#222222] font-mono text-xs font-bold mb-3 border border-[#222222] sticker-shadow">
            <Gift className="w-3.5 h-3.5" />
            <span>GIVE THE GIFT OF MUD</span>
          </div>
          <h1 className="font-serif-display text-4xl sm:text-6xl font-black text-[#222222] tracking-tight">
            CLAY GIFT CARDS.
          </h1>
          <p className="font-hand text-2xl text-[#E94468] font-bold mt-1">
            "Redeemable for wonky ceramics or messy weekend workshops."
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Live Card Preview */}
          <div className="lg:col-span-5 space-y-4 sticky top-24">
            <span className="text-xs font-mono font-bold text-[#777777] uppercase block">
              LIVE DIGITAL VOUCHER PREVIEW:
            </span>

            <div className={`p-6 sm:p-8 rounded-[36px_20px_40px_24px] border-3 border-[#222222] shadow-[6px_6px_0px_#222222] aspect-[16/10] flex flex-col justify-between transition-all ${
              cardTheme === 'pink' ? 'bg-[#F05A78] text-white' :
              cardTheme === 'yellow' ? 'bg-[#F5C84C] text-[#222222]' :
              cardTheme === 'blue' ? 'bg-[#78C9D9] text-[#222222]' :
              'bg-[#222222] text-[#FFF8E8]'
            }`}>
              <div className="flex items-center justify-between">
                <span className="font-serif-display font-black text-xl tracking-tight">
                  OOF! CLAY CLUB
                </span>
                <span className="font-hand text-xl font-bold">
                  ★ Gift Voucher
                </span>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-wider opacity-80">
                  FOR: {recipientName || 'Your Favorite Human'}
                </p>
                <div className="font-mono text-3xl sm:text-4xl font-black mt-1">
                  {formatPrice(finalAmount)}
                </div>
                <p className="font-hand text-sm mt-1 line-clamp-2 italic opacity-90">
                  "{message}"
                </p>
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono opacity-80 pt-2 border-t border-current/20">
                <span>REDEEMABLE ONLINE & IN STUDIO</span>
                <span>NO EXPIRY DATE</span>
              </div>
            </div>

            {/* Theme selector */}
            <div className="flex items-center gap-2 pt-2">
              <span className="text-xs font-mono font-bold text-[#777777]">CARD VIBE:</span>
              {[
                { id: 'pink', color: '#F05A78' },
                { id: 'yellow', color: '#F5C84C' },
                { id: 'blue', color: '#78C9D9' },
                { id: 'checker', color: '#222222' }
              ].map(t => (
                <button
                  key={t.id}
                  onClick={() => setCardTheme(t.id as any)}
                  className={`w-7 h-7 rounded-full border-2 border-[#222222] ${
                    cardTheme === t.id ? 'ring-2 ring-[#222222] scale-110' : ''
                  }`}
                  style={{ backgroundColor: t.color }}
                />
              ))}
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 bg-[#FFF8E8] p-6 sm:p-8 rounded-[36px_20px_40px_24px] border-3 border-[#222222] shadow-[6px_6px_0px_#222222]">
            
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-5 text-xs">
                
                {/* 1. Denomination */}
                <div>
                  <label className="font-mono font-bold uppercase text-[#222222] block mb-2">
                    1. Select Value
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {amounts.map(amt => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => { setSelectedAmount(amt); setCustomAmount(''); }}
                        className={`p-3 rounded-xl border-2 border-[#222222] font-mono text-xs font-bold transition-all ${
                          selectedAmount === amt && !customAmount
                            ? 'bg-[#F05A78] text-white shadow-[2px_2px_0px_#222222]'
                            : 'bg-white text-[#222222]'
                        }`}
                      >
                        {formatPrice(amt)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Recipient Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold block mb-1">Recipient Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Radhika"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      className="w-full p-2.5 rounded-xl border-2 border-[#222222] bg-white"
                    />
                  </div>

                  <div>
                    <label className="font-bold block mb-1">Recipient Email</label>
                    <input
                      type="email"
                      required
                      placeholder="radhika@example.com"
                      value={recipientEmail}
                      onChange={(e) => setRecipientEmail(e.target.value)}
                      className="w-full p-2.5 rounded-xl border-2 border-[#222222] bg-white"
                    />
                  </div>

                  <div>
                    <label className="font-bold block mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Kabir"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="w-full p-2.5 rounded-xl border-2 border-[#222222] bg-white"
                    />
                  </div>

                  <div>
                    <label className="font-bold block mb-1">Personal Message</label>
                    <input
                      type="text"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full p-2.5 rounded-xl border-2 border-[#222222] bg-white"
                    />
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-[#F05A78] text-white font-bold text-sm sm:text-base border-3 border-[#222222] hover:bg-[#E94468] hover:scale-[1.01] active:scale-98 transition-all shadow-[4px_4px_0px_#222222] flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>SEND GIFT CARD • {formatPrice(finalAmount)}</span>
                </button>

              </form>
            ) : (
              <div className="text-center py-8 space-y-4">
                <div className="text-5xl animate-bounce">🎁</div>
                <h3 className="font-serif-display text-2xl sm:text-3xl font-black text-[#222222]">
                  GIFT CARD SENT!
                </h3>
                <p className="font-hand text-xl text-[#F05A78] font-bold">
                  "We’ve delivered the voucher straight to {recipientEmail}."
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 rounded-full bg-[#222222] text-white font-bold text-xs"
                >
                  Send Another Card
                </button>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
