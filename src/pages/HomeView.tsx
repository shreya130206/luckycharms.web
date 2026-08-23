import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { IntroSection } from '../components/IntroSection';
import { ProductCategories } from '../components/ProductCategories';
import { ShopWeirdStuff } from '../components/ShopWeirdStuff';
import { WorkshopPreview } from '../components/WorkshopPreview';
import { WhyLuckyCharm } from '../components/WhyLuckyCharm';
import { BrandStorySection } from '../components/BrandStorySection';
import { MakingProcessSection } from '../components/MakingProcessSection';
import { InstagramFeed } from '../components/InstagramFeed';
import { NewsletterSection } from '../components/NewsletterSection';
import { FinalCtaSection } from '../components/FinalCtaSection';

export const HomeView: React.FC = () => {
  return (
    <div className="w-full">
      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Intro: COME PLAY WITH CLAY */}
      <IntroSection />

      {/* 3. Shop: LITTLE THINGS. BIG CHARM */}
      <ProductCategories />

      {/* 4. Bestsellers: THE LUCKY FAVOURITES ♡ */}
      <ShopWeirdStuff />

      {/* 5. Workshops: YOUR HANDS. OUR CLAY. LET'S MAKE SOMETHING */}
      <WorkshopPreview />

      {/* 6. Why Lucky Charm */}
      <WhyLuckyCharm />

      {/* 7. Brand Story: IT STARTED WITH A LUMP OF CLAY */}
      <BrandStorySection />

      {/* 8. The Making Process: FROM CLAY TO CHARM */}
      <MakingProcessSection />

      {/* 9. Studio & Community: SHOW US YOUR LUCKY CHARM */}
      <InstagramFeed />

      {/* 10. Newsletter: JOIN THE LUCKY CLUB ✦ */}
      <NewsletterSection />

      {/* 11. Final CTA: READY TO GET YOUR HANDS DIRTY? */}
      <FinalCtaSection />
    </div>
  );
};
