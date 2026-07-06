import React from 'react';
import avatarImg from '../assets/designer_avatar.png';
import { GithubIcon, LinkedinIcon } from './Icons';
import TextType from './TextType';

export default function Hero() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 90;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-glow"></div>
      
      <div className="container">
        <div className="hero-card">
          
          {/* Left Text Column */}
          <div className="hero-text-col">
            <div className="hello-badge-wrap">
              {/* Sparkle SVGs matching the template decoration */}
              <svg className="sparkle-decor-left" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z" />
              </svg>
              
              <div className="hello-badge">Hello!</div>
              
              <svg className="sparkle-decor-right" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2Z" />
              </svg>
            </div>
            
            <h1>
              I'm <span className="name-orange">Pravin</span>,<br />
              <TextType
                text={["Java Full-Stack Developer", "Software Engineer", "Problem Solver"]}
                typingSpeed={75}
                deletingSpeed={40}
                pauseDuration={2000}
                showCursor={true}
                cursorCharacter="|"
                className="hero-typed-text inline-block"
                as="span"
              />
            </h1>
            
            <p className="hero-sub">
              I specialize in engineering robust backend architectures and interactive user interfaces. Leveraging Spring Boot, REST APIs, and React.js, I design and deploy scalable, high-performance web applications.
            </p>
            
            <div className="hero-buttons">
              <button onClick={() => scrollToSection('projects')} className="btn btn-primary">
                Portfolio ➔
              </button>
              <button onClick={() => scrollToSection('contact')} className="btn btn-outline-dark">
                Hire me
              </button>
            </div>

            <div className="hero-social-links">
              <a href="mailto:727723EUCS170@skcet.ac.in" className="social-box" aria-label="Email">
                <span className="email-symbol">@</span>
              </a>
              <a href="https://github.com/pravinsundarrajan" target="_blank" rel="noopener noreferrer" className="social-box" aria-label="GitHub">
                <GithubIcon size={24} />
              </a>
              <a href="https://linkedin.com/in/pravin-ps-052b872a0/" target="_blank" rel="noopener noreferrer" className="social-box" aria-label="LinkedIn">
                <LinkedinIcon size={24} />
              </a>
            </div>
          </div>

          {/* Center Profile Portrait Column */}
          <div className="hero-avatar-col">
            <img 
              src={avatarImg} 
              className="avatar-image animate-float" 
              alt="Pravin - Java Full-Stack Developer" 
            />
          </div>

        </div>
      </div>
    </section>
  );
}
