import React, { useEffect, useRef, useState } from 'react';
import { ReactLenis } from 'lenis/react';
import LoadingScreen from './components/LoadingScreen';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const cursorRef = useRef(null);
  const [showLoading, setShowLoading] = useState(true);

  useEffect(() => {
    // Custom Cursor logic
    const handleMouseMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <ReactLenis root>
      <div className="relative w-full min-h-screen bg-[#050505] text-white selection:bg-[#3B82F6]/30 selection:text-white">
        
        {showLoading ? (
          <LoadingScreen onComplete={() => setShowLoading(false)} />
        ) : null}

        {/* Custom Cursor */}
        <div 
          ref={cursorRef} 
          className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-brand-blue pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 ease-out mix-blend-screen hidden md:flex items-center justify-center"
        >
          <div className="w-1.5 h-1.5 bg-brand-blue rounded-full" />
        </div>

        <header className="fixed top-0 w-full z-50 p-6 glass border-b-0">
          <nav className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="text-xl font-display font-bold tracking-tighter">
              PS<span className="text-brand-blue">.</span>
            </div>
            <div className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#skills" className="hover:text-white transition-colors">Skills</a>
              <a href="#projects" className="hover:text-white transition-colors">Projects</a>
              <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            </div>
          </nav>
        </header>

        <main className="px-6 max-w-7xl mx-auto overflow-hidden">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        
        <Footer />
      </div>
    </ReactLenis>
  );
}

export default App;
