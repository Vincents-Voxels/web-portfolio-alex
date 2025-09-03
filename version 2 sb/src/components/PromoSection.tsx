import React from 'react';
import { ChevronDown } from 'lucide-react';

const PromoSection: React.FC = () => {
  return (
    <section className="container py-8 pb-14" id="fun-callout">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
        <div className="relative aspect-square overflow-hidden rounded-2xl">
          <img 
            src="https://i.ibb.co/PsPvGNp0/Chat-GPT-Image-Sep-2-2025-10-04-37-PM.png" 
            alt="Preview feature image" 
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        
        <div className="flex flex-col justify-center items-center text-center gap-2">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-wide m-0">
            Check out something fun I coded for this preview
          </h2>
          <div className="flex justify-center items-center mt-1.5" aria-hidden="true">
            <ChevronDown 
              size={40} 
              className="text-cyan-400 bounce-y" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoSection;