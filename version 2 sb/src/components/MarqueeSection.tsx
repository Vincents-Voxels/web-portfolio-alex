import React from 'react';

const MarqueeSection: React.FC = () => {
  return (
    <section className="marquee-section">
      <div className="box">
        <div className="inner first">
          <span>Hello World</span>
        </div>
        <div className="inner second">
          <span>Hello World</span>
        </div>
      </div>
    </section>
  );
};

export default MarqueeSection;