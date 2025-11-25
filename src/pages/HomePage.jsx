import React from 'react';
import FooterAnimation from '../components/FooterAnimation';
import Navbar from '../components/Navbar';
import BestSelling from '../components/BestSelling';
import Hero from '../components/Hero';
import WhyChooseUs from '../components/WhyChooseUs';
import About from '../components/About';
import Testimonials from '../components/Testimonials'
import HeroComponentC from '../components/HeroComponentC';
import NewsSubs from '../components/NewsSubs';
import Gallery from '../components/Gallery';

const HomePage = () => {
  return (
    <FooterAnimation>
      <Navbar />
      <Hero />
      <WhyChooseUs />
      <BestSelling />
      <HeroComponentC />
      <About />
      <Testimonials />
      <NewsSubs />
      <Gallery />
    </FooterAnimation>
  );
};

export default HomePage;