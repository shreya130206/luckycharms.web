import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, MapPin, Mail, Clock, Instagram } from 'lucide-react';
import { ProductCategory } from '../types';

export const Footer: React.FC = () => {
  const { navigate, setSelectedCategory } = useApp();

  const handleCategoryNav = (cat: ProductCategory) => {
    setSelectedCategory(cat);
    navigate('shop');
  };

  return (
    <footer className="bg-[#FFF0F2] text-[#3D2B28] pt-14 pb-10 border-t-2 border-[#3D2B28]/15 relative overflow-hidden">
      
      {/* Decorative Pastel Starbursts & Clover */}
      <div className="absolute top-4 left-10 text-[#FFAAA6] text-3xl select-none pointer-events-none">
        ✦
      </div>
      <div className="absolute top-12 right-12 text-[#F9D342] text-4xl select-none pointer-events-none">
        ✿
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main 4-Column Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 pb-12 border-b-2 border-[#3D2B28]/15">
          
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <div 
              onClick={() => navigate('home')} 
              className="cursor-pointer flex items-center gap-2 select-none mb-2"
            >
              <div className="w-9 h-9 rounded-full bg-[#7BC88F] border-2 border-[#3D2B28] flex items-center justify-center text-white text-lg font-bold shadow-[1px_1px_0px_#3D2B28]">
                🍀
              </div>
              <span className="font-serif-display text-2xl font-black text-[#3D2B28]">
                lucky<span className="text-[#FA7B93]">charm</span>
              </span>
            </div>

            <p className="font-hand text-xl font-bold text-[#FA7B93] mb-3">
              Made by hand. Made to make you smile.
            </p>

            <p className="text-xs sm:text-sm text-[#7A635E] leading-relaxed max-w-sm">
              Handmade ceramics, playful pottery and creative workshops for people who believe everyday things deserve a little more personality.
            </p>

            <div className="mt-5 flex flex-col gap-2 text-xs text-[#8C6D66]">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#FA7B93]" />
                <span>#418, 12th Main Road, Indiranagar, Bengaluru, 560038</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#F9D342]" />
                <span>Wed–Sun: 11:00 AM – 8:00 PM (Studio & Shop open)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#FFB085]" />
                <a href="mailto:hello@luckycharmpottery.com" className="hover:text-[#FA7B93] font-bold">
                  hello@luckycharmpottery.com
                </a>
              </div>
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h4 className="font-serif-display text-base font-black text-[#3D2B28] mb-4 uppercase tracking-wider">
              SHOP
            </h4>
            <ul className="space-y-2.5 text-xs font-bold text-[#7A635E]">
              <li>
                <button onClick={() => handleCategoryNav('mugs')} className="hover:text-[#FA7B93] transition-colors">
                  Mugs
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryNav('bowls')} className="hover:text-[#FA7B93] transition-colors">
                  Bowls
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryNav('plates')} className="hover:text-[#FA7B93] transition-colors">
                  Plates
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryNav('vases')} className="hover:text-[#FA7B93] transition-colors">
                  Vases
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryNav('planters')} className="hover:text-[#FA7B93] transition-colors">
                  Planters
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryNav('oddities')} className="hover:text-[#FA7B93] transition-colors">
                  Oddities
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryNav('all')} className="text-[#FA7B93] font-black hover:underline pt-1 block">
                  All Ceramics →
                </button>
              </li>
            </ul>
          </div>

          {/* Studio Column */}
          <div>
            <h4 className="font-serif-display text-base font-black text-[#3D2B28] mb-4 uppercase tracking-wider">
              STUDIO
            </h4>
            <ul className="space-y-2.5 text-xs font-bold text-[#7A635E]">
              <li>
                <button onClick={() => navigate('workshops')} className="hover:text-[#FA7B93] transition-colors">
                  Workshops
                </button>
              </li>
              <li>
                <button onClick={() => navigate('workshops')} className="hover:text-[#FA7B93] transition-colors">
                  Private Events & Clay Parties
                </button>
              </li>
              <li>
                <button onClick={() => navigate('gift-cards')} className="hover:text-[#FA7B93] transition-colors">
                  Gift Cards
                </button>
              </li>
              <li>
                <button onClick={() => navigate('contact')} className="hover:text-[#FA7B93] transition-colors">
                  Studio Hours & Location
                </button>
              </li>
              <li>
                <button onClick={() => navigate('custom-orders')} className="hover:text-[#FA7B93] transition-colors">
                  Custom Orders
                </button>
              </li>
            </ul>
          </div>

          {/* About & Contact Column */}
          <div>
            <h4 className="font-serif-display text-base font-black text-[#3D2B28] mb-4 uppercase tracking-wider">
              ABOUT & CONTACT
            </h4>
            <ul className="space-y-2.5 text-xs font-bold text-[#7A635E]">
              <li>
                <button onClick={() => navigate('about')} className="hover:text-[#FA7B93] transition-colors">
                  Our Story
                </button>
              </li>
              <li>
                <button onClick={() => navigate('about')} className="hover:text-[#FA7B93] transition-colors">
                  The Making Process
                </button>
              </li>
              <li>
                <button onClick={() => navigate('journal')} className="hover:text-[#FA7B93] transition-colors">
                  Studio Journal
                </button>
              </li>
              <li>
                <button onClick={() => navigate('faq')} className="hover:text-[#FA7B93] transition-colors">
                  Studio FAQs
                </button>
              </li>
              <li>
                <button onClick={() => navigate('contact')} className="hover:text-[#FA7B93] transition-colors">
                  Visit the Studio
                </button>
              </li>
              <li className="pt-2">
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#3D2B28] text-xs font-black text-[#FA7B93] hover:bg-[#FA7B93] hover:text-white transition-all shadow-xs"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>@luckycharmpottery</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Small Print Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold text-[#8C6D66]">
          <p>© Lucky Charm Ceramics. Made with love and slightly messy hands.</p>
          <div className="flex items-center gap-4 text-[11px] font-mono">
            <button onClick={() => navigate('faq')} className="hover:text-[#FA7B93]">Shipping & Returns</button>
            <span>•</span>
            <button onClick={() => navigate('faq')} className="hover:text-[#FA7B93]">Privacy Policy</button>
            <span>•</span>
            <button onClick={() => navigate('faq')} className="hover:text-[#FA7B93]">Terms of Service</button>
          </div>
        </div>

      </div>
    </footer>
  );
};
