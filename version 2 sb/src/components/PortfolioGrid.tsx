import React from 'react';
import PortfolioCard from './PortfolioCard';
import { portfolioItems } from '../data/portfolio';

const PortfolioGrid: React.FC = () => {
  return (
    <>
      <div className="container">
        <p className="mx-auto mb-10 py-3 px-4 border border-dashed border-gray-600 rounded-xl text-gray-300 bg-gray-800/50 text-sm">
          Alongside website development; I do Marketing, AI UGC, and other AI Automations for businesses.
        </p>
      </div>

      <section className="container-wide" id="work">
        <div className="portfolio-grid stacked">
          {portfolioItems.map((item, index) => (
            <PortfolioCard key={index} {...item} />
          ))}
        </div>
      </section>
    </>
  );
};

export default PortfolioGrid;