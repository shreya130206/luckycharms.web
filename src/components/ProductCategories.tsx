import React from 'react';
import { useApp } from '../context/AppContext';
import { ProductCategory } from '../types';
import { Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface CategoryItem {
  id: ProductCategory;
  title: string;
  copy: string;
  emoji: string;
  bgColor: string;
  image: string;
}

export const ProductCategories: React.FC = () => {
  const { navigate, setSelectedCategory } = useApp();

  const categories: CategoryItem[] = [
    {
      id: 'mugs',
      title: 'MUGS',
      copy: 'For coffee, chai, hot chocolate and everything in between.',
      emoji: '☕️',
      bgColor: 'bg-[#FFAAA6]',
      image: 'https://images.openai.com/static-rsc-4/Su4ij7KbBh7qbbk3uenRVmEYjoTOyL1O7qHrbOPNVLlwglJw3oa0XkUnKKrWA98fGEd0377e0J3W7EVEYc_8-4uoXSuVlbraNLMjz4O9MoX19aYRNBAeWboa5o3ibr4-BilbF0Az7kkeCMhMohpFok6l0Z61atnD1-s59UE67tAIYCXGCNvQzK9x2OBVpHdX?purpose=fullsize'
    },
    {
      id: 'bowls',
      title: 'BOWLS',
      copy: 'For cereal, snacks, pasta and midnight cravings.',
      emoji: '🥣',
      bgColor: 'bg-[#FFB085]',
      image: 'https://images.openai.com/static-rsc-4/DYGnsK6Vigqvz6SB2Mz9YvAuW6I-HsVkBwuuQV4CNm5mITldDZtdlE-hK2BWYtMSEL2HDElsoxmNG7IWRoAQbRwHy05Q9bg4TxjRQpaueKknZHy1omibyvndiFkOaAHhUve7BJnipFWhliKM7TBZVAWY_cJ7nd1NRK1MoHDa6fMeu83w5Gm0F_Wxsw1Y-JLL?purpose=fullsize'
    },
    {
      id: 'plates',
      title: 'PLATES',
      copy: 'Because even toast deserves a nice plate.',
      emoji: '🍽️',
      bgColor: 'bg-[#F9D342]',
      image: 'https://images.openai.com/static-rsc-4/8yxnfjGxBXYCWVbnKUh6oN2IoMOUjAPqzYfJe_xo9SWcVhE528Gp1rGZfkhHG7XzU330FMmeO9SBvwdZQRT5c7-x7hNZZ-fsmmtThU-drVS_-JxuOjx95xAXcL9QreHZusWtsrIqh_p82tAOXidUpD3GqD7WOuRmLDN7YEfer0xafZj6bp9VAlxoP45HYr4M?purpose=fullsize'
    },
    {
      id: 'vases',
      title: 'VASES',
      copy: 'For flowers, branches or simply looking pretty on a shelf.',
      emoji: '🌸',
      bgColor: 'bg-[#7BC88F]',
      image: 'https://images.openai.com/static-rsc-4/rmFpdz814gLMJkBiAFouU9rLCFBHEownCN4UpVG_NnKtKGyEKwKZVt4By0BvtMuXsLSN6wMpO3D9XrMTaY8OB-U2aVebuii42yiih-CPebBxnjvR0rWULBcCGMPMtyRd3s8cDIfYsxxseV-YWl1ivBb3O3Wuo1qy7glzAZTQLaf0uPjO7VRva-yp9uRVksQS?purpose=fullsize'
    },
    {
      id: 'planters',
      title: 'PLANTERS',
      copy: 'A happy home for your green little friends.',
      emoji: '🪴',
      bgColor: 'bg-[#D2C93A]',
      image: 'https://images.openai.com/static-rsc-4/rGZJ3nfTdk0GKBFuR2kPHlLDpe78jLPBTYNit_KyzhVRvdKjTYf3Bd6OffOGmpMEXjjJWTbfmlZU0lvFWU1UrD3cjfL5FtCBfukz4v52n-cPgDs0CR1fo0R0601ASYwxbYLzX8pMQ7hh-3fxWUm7QTcU9FktnHHpOpn1oHW4AptjcCyhRVcLAb3CY6woK8ol?purpose=fullsize'
    },
    {
      id: 'oddities',
      title: 'ODDITIES',
      copy: 'Tiny ceramic creatures, trinkets and wonderfully unnecessary things.',
      emoji: '🍀',
      bgColor: 'bg-[#FA7B93]',
      image: 'https://images.openai.com/static-rsc-4/ldaczL-H6IbIHw0jJeE4kBNmE5md4ViO1vfFftixEiiL3m_o_W9iZSH_YjSyFldF7-8G-ZZ3Fw_NnfJARMHyCESMlfVTDF8gOAR9nubpgnQvjY-giXgzuM4dX0Y9hxmGcd7P63nFyIVIoXTvy2i4y8e4mmXhBQh1CpnUa7aOApwufwapTYCZzWbKeKQMgqD-?purpose=fullsize'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-[#FFFBF8] border-b-2 border-[#3D2B28]/15 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#F9D342] text-[#3D2B28] font-mono text-xs font-bold mb-3 border border-[#3D2B28] shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#FA7B93]" />
            <span>CERAMIC COLLECTIONS</span>
          </div>
          <h2 className="font-serif-display text-3xl sm:text-5xl md:text-6xl font-black text-[#3D2B28] tracking-tight">
            LITTLE THINGS. BIG CHARM.
          </h2>
          <p className="text-base sm:text-lg text-[#5A4540] mt-3 max-w-xl mx-auto">
            Meet our collection of handmade ceramics — created slowly, finished by hand and made to bring a little personality to your everyday rituals.
          </p>
        </div>

        {/* Categories 6-Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              onClick={() => {
                setSelectedCategory(cat.id);
                navigate('shop');
              }}
              className="group cursor-pointer bg-white rounded-3xl border-2 border-[#3D2B28] overflow-hidden shadow-[4px_4px_0px_#3D2B28] hover:shadow-[6px_6px_0px_#3D2B28] hover:-translate-y-1 transition-all flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-[#3D2B28] bg-[#FFEAE5]">
                <img
                  src={cat.image}
                  alt={cat.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute top-3 left-3 ${cat.bgColor} text-[#3D2B28] px-3 py-1 rounded-full border-2 border-[#3D2B28] font-black text-xs shadow-[2px_2px_0px_#3D2B28] flex items-center gap-1.5`}>
                  <span>{cat.emoji}</span>
                  <span>{cat.title}</span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif-display text-2xl font-black text-[#3D2B28] group-hover:text-[#FA7B93] transition-colors flex items-center justify-between">
                    <span>{cat.title}</span>
                    <span className="text-sm font-mono text-[#FA7B93] group-hover:translate-x-1 transition-transform">→</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6D534E] mt-2 leading-relaxed">
                    {cat.copy}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#3D2B28]/10 flex items-center justify-between text-xs font-bold text-[#FA7B93]">
                  <span>Explore Category</span>
                  <span>✿</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={() => {
              setSelectedCategory('all');
              navigate('shop');
            }}
            className="px-8 py-3.5 rounded-full bg-[#FA7B93] text-white font-black text-sm sm:text-base border-2 border-[#3D2B28] hover:bg-[#F88D9E] hover:scale-105 active:scale-95 transition-all shadow-[4px_4px_0px_#3D2B28] inline-flex items-center gap-2 group"
          >
            <span>SHOP ALL CERAMICS</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};
