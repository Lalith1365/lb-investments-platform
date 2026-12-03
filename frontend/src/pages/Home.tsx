import React from 'react';
import Hero from '../components/home/Hero';
import FeaturedStartups from '../components/home/FeaturedStartups';
import HowItWorks from '../components/home/HowItWorks';
import InvestmentMinimum from '../components/home/InvestmentMinimum';
import Testimonials from '../components/home/Testimonials';

const Home: React.FC = () => {
  return (
    <div>
      <Hero />
      <FeaturedStartups />
      <HowItWorks />
      <InvestmentMinimum />
      <Testimonials />
    </div>
  );
};

export default Home;