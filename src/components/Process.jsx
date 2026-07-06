import React from 'react';

export default function Process() {
  const pillars = [
    {
      title: 'Working Prototype',
      description: 'Creating interactive design flows to validate UX logic and layout behaviors before writing production code.',
      icon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="5 3 19 12 5 21 5 3" />
        </svg>
      )
    },
    {
      title: 'Animations',
      description: 'Enforcing smooth transitions and visual feedbacks that guide the user journey and feel premium.',
      icon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      )
    },
    {
      title: 'Fully Auto Layout',
      description: 'Implementing pixel-perfect, flex-based grids that dynamically reposition elements across screens.',
      icon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <line x1="9" x2="9" y1="3" y2="21" />
          <line x1="15" x2="15" y1="3" y2="21" />
        </svg>
      )
    },
    {
      title: 'Glassmorphism',
      description: 'Combining high-blur backdrops, thin outer border highlights, and vibrant backglows for modern UI depth.',
      icon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      )
    }
  ];

  return (
    <section id="process" className="process-section">
      <div className="container">
        <div className="process-layout">
          
          {/* Left Text Block */}
          <div className="process-text">
            <span className="badge badge-accent" style={{ marginBottom: '1.2rem' }}>How We Deliver</span>
            <h2>
              Our <span className="accent-title">Execution</span> Pillars
            </h2>
            <p>
              We don't just build sites; we craft digital experiences. Our design process ensures that every project we deliver is modern, responsive, interactive, and aligned with cutting-edge visual standards.
            </p>
            <p style={{ opacity: 0.8, fontSize: '1rem' }}>
              By merging Figma-precision UI layouts with performant code, we skip the basic minimum viable product stage and leap directly into high-fidelity, high-performing websites.
            </p>
          </div>

          {/* Right Floating Badges Grid */}
          <div className="pillars-showcase">
            {pillars.map((pillar, index) => (
              <div key={index} className="pillar-badge-card glass-panel glow-card">
                <div className="pillar-badge-title">
                  <span className="pillar-dot"></span>
                  {pillar.title}
                </div>
                <div className="pillar-badge-desc">
                  {pillar.description}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
