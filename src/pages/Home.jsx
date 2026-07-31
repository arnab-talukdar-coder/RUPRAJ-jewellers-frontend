import React from 'react';
import HeroCarousel from '../components/HeroCarousel';
import OccasionShop from '../components/OccasionShop';
import ShopByCategory from '../components/ShopByCategory';
import GiftingBanner from '../components/GiftingBanner';
import BestSellers from '../components/BestSellers';
import CollectionShowcase from '../components/CollectionShowcase';
import ShopByBudget from '../components/ShopByBudget';
import Testimonials from '../components/Testimonials';
import Promises from '../components/Promises';
import VisitStore from '../components/VisitStore';
import FadeInSection from '../components/FadeInSection';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import { Helmet } from 'react-helmet-async';

const Home = () => {
  return (
    <main>
      <Helmet>
        <title>Rupraj Jewellers | Exquisite Gold & Diamond Jewellery</title>
        <meta name="description" content="Discover exquisite gold, silver, and diamond jewellery at Rupraj Jewellers. Shop our latest trending collections, rings, necklaces, and more." />
      </Helmet>
      <FloatingWhatsApp />
      <HeroCarousel />
      <FadeInSection><OccasionShop /></FadeInSection>
      <FadeInSection><ShopByCategory /></FadeInSection>
      <FadeInSection><GiftingBanner /></FadeInSection>
      <FadeInSection><BestSellers /></FadeInSection>
      <FadeInSection><CollectionShowcase /></FadeInSection>
      <FadeInSection><ShopByBudget /></FadeInSection>
      <FadeInSection><Testimonials /></FadeInSection>
      <FadeInSection><Promises /></FadeInSection>
      {/* <Newsletter /> */}
      <FadeInSection><VisitStore /></FadeInSection>
    </main>
  );
};

export default Home;
