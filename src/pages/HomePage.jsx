import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import SystemStatus from '../components/SystemStatus';

const HomePage = () => {
  return (
    <main className="flex-grow pt-20 relative">
      <Hero />
      <Features />
      <SystemStatus />
    </main>
  );
};

export default HomePage;
