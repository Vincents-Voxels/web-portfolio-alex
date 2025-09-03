import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-gray-800 border-t border-gray-700">
      <div className="container">
        <div className="flex justify-between items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2.5 font-extrabold tracking-wide">
            <div 
              className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-500" 
              aria-hidden="true"
            ></div>
            <span>Elevate with AI</span>
          </div>
          
          <div className="text-gray-400 text-sm">
            © 2025 Elevate with AI · Built by Vincent Alexander
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;