import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Process from './components/Process';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Skills from './components/Skills';
import Experience from './components/Experience';
import CursorTrailer from './components/CursorTrailer';
import ThreeDBackground from './components/ThreeDBackground';

export default function App() {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="portfolio-app">
      {/* Immersive 3D WebGL Particle & Geometric Scene Background */}
      <ThreeDBackground />

      {/* Smooth Cursor Trailer tracking mouse pointers */}
      <CursorTrailer />

      {/* Header Split Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main>
        <Hero />
        <Services />
        <Skills />
        <Experience />
        <Process />
        <Projects />
        <Contact />
      </main>

      {/* Modern Footer */}
      <footer className="portfolio-footer">
        <div className="container footer-container">
          <div className="footer-info">
            <h3 className="footer-logo">Portfolio<span className="dot">.</span></h3>
            <p className="footer-title">Product Design & Development Studio</p>
          </div>
          
          <div className="footer-copyright">
            <p>© {currentYear} Portfolio. All rights reserved.</p>
            <p className="footer-subtext">Designed & Crafted with React + Vite</p>
          </div>

          <button onClick={handleBackToTop} className="back-to-top-btn" aria-label="Scroll back to top">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="18 15 12 9 6 15" />
            </svg>
          </button>
        </div>
      </footer>
    </div>
  );
}

