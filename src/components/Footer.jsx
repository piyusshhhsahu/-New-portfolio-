import React from 'react';
import { FiGithub, FiLinkedin, FiTwitter, FiArrowUp } from 'react-icons/fi';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-8 border-t border-white/10 relative z-10 bg-brand-dark">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-2xl font-display font-black tracking-tighter">
          PS<span className="text-brand-blue">.</span>
        </div>
        
        <div className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Piyush Sahu. All rights reserved.
        </div>
        
        <div className="flex items-center gap-4">
          <a href="https://github.com/piyusshhhsahu" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
            <FiGithub size={20} />
          </a>
          <a href="https://www.linkedin.com/in/piyush-sahu-529563301" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-brand-blue transition-colors">
            <FiLinkedin size={20} />
          </a>
          
          <button 
            onClick={scrollToTop}
            className="ml-4 p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-white transition-colors hover:-translate-y-1"
          >
            <FiArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}
