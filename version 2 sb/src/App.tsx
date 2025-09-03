import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PortfolioGrid from './components/PortfolioGrid';
import PromoSection from './components/PromoSection';
import Footer from './components/Footer';
import CatAnimation from './components/CatAnimation';
import MarqueeSection from './components/MarqueeSection';
import './styles/global.css';
import './styles/cat-animation.css';
import './styles/marquee.css';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <PortfolioGrid />
      <PromoSection />
      <Footer />
      <MarqueeSection />
      <CatAnimation />
    </div>
  );
}

export default App;