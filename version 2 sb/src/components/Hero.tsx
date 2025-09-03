import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="py-16 text-center">
      <div className="container">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-3 tracking-wide">
          <span className="gradient-text">Vincent Alexander</span> — Selected Work
        </h1>
        <p className="text-gray-400 max-w-3xl mx-auto text-lg">
          Live, clickable previews of recent projects. Click any window to open the full site in a new tab. 
          Some sites block embedding; you'll still be able to click through.
        </p>
      </div>
    </section>
  );
};

export default Hero;