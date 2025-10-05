import React from 'react';
import Navbar from '../components/landingpage/Navbar';
import Hero from '../components/landingpage/Hero';
import Demo from '../components/landingpage/Demo';
import Services from '../components/landingpage/Services';
import Products from '../components/landingpage/Products';
import FAQ from '../components/landingpage/FAQ';
import Footer from '../components/landingpage/Footer';

const Home = () => {
  return (
    <div style={{ 
      fontFamily: 'system-ui, -apple-system, sans-serif',
      margin: 0,
      padding: 0,
      width: '100%',
      overflowX: 'hidden'
    }}>
      <Navbar />
      <Hero />
      <Demo />
      <Services />
      <Products />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Home;