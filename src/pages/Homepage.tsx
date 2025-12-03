import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ProcessSection from '../components/ProcessSection';
import KnowHowSection from '../components/KnowHowSection';
import Footer from '../components/Footer';

const Homepage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <ProcessSection />
      <KnowHowSection />
      <Footer />
    </div>
  );
};

export default Homepage;
