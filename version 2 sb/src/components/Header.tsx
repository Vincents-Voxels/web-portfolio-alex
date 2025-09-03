import React from 'react';

const Header: React.FC = () => {
  const handleBookCall = () => {
    window.location.hash = 'contact';
  };

  return (
    <header className="py-5 border-b border-gray-700 sticky top-0 z-50 backdrop-blur-sm bg-gray-900/60">
      <div className="container">
        <nav className="flex justify-between items-center gap-4">
          <a href="#" className="flex items-center gap-2.5 font-extrabold tracking-wide" aria-label="Elevate with AI home">
            <div 
              className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-500" 
              aria-hidden="true"
            ></div>
            <span className="text-lg">Elevate with AI</span>
          </a>
          
          <div className="hidden md:flex gap-5 items-center">
            <a href="https://elevatewithai.xyz#work" className="text-gray-400 hover:text-white font-semibold text-sm transition-colors">
              Work
            </a>
            <a href="https://elevatewithai.xyz#services" className="text-gray-400 hover:text-white font-semibold text-sm transition-colors">
              Services
            </a>
            <a href="https://elevatewithai.xyz#about" className="text-gray-400 hover:text-white font-semibold text-sm transition-colors">
              About
            </a>
            <a href="https://elevatewithai.xyz#contact" className="text-gray-400 hover:text-white font-semibold text-sm transition-colors">
              Contact
            </a>
          </div>
          
          <button 
            onClick={handleBookCall}
            className="bg-gradient-to-r from-cyan-400 to-purple-500 text-white border-none py-2.5 px-4 rounded-lg font-bold cursor-pointer transition-opacity hover:opacity-90"
          >
            Book a call
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;