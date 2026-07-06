import React from 'react';
import { CodeIcon, ServerIcon, DatabaseIcon } from './Icons';
import TiltCard from './TiltCard';

export default function Services() {
  const servicesData = [
    {
      title: 'UI/UX Design',
      icon: (
        <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" />
          <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
          <path d="M12 2v6" />
          <path d="M12 16v6" />
          <path d="M2 12h6" />
          <path d="M16 12h6" />
        </svg>
      ),
      description: 'Crafting responsive user interfaces, pixel-perfect layouts, interactive prototypes, and high-fidelity mockups optimized for user experience.',
      tags: ['Wireframing', 'Interactive Prototypes', 'Animations', 'Figma']
    },
    {
      title: 'Full-Stack Development',
      icon: <CodeIcon size={32} />,
      description: 'Building robust, end-to-end web applications with rapid response times, utilizing Spring Boot on the backend and modern React on the frontend.',
      tags: ['React.js', 'Spring Boot', 'RESTful APIs', 'Node.js']
    },
    {
      title: 'Database Architecture',
      icon: <DatabaseIcon size={32} />,
      description: 'Designing highly optimized schemas, index arrangements, and scaling strategies for relational databases like MySQL and document stores like MongoDB.',
      tags: ['MySQL', 'MongoDB', 'Indexing', 'Query Optimization']
    },
    {
      title: 'Smart Systems & IoT',
      icon: <ServerIcon size={32} />,
      description: 'Engineering real-time telemetry streaming pipelines, express API routing grids, and IoT simulation systems with live dashboard panels.',
      tags: ['IoT Simulation', 'Express.js', 'WebSockets', 'Dashboard Analytics']
    }
  ];

  return (
    <section id="services" className="services-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="badge badge-accent" style={{ marginBottom: '1.2rem' }}>Our Capabilities</span>
          <h2>
            Core <span className="accent-title">Services</span>
          </h2>
          <p>
            We combine modern product design with high-performance software engineering to build robust digital solutions from start to finish.
          </p>
        </div>

        {/* Services Grid */}
        <div className="services-grid grid-2">
          {servicesData.map((service, index) => (
            <TiltCard key={index} className="service-card glass-panel">
              <div className="service-shape-wrapper">
                <div className="service-shape-glow"></div>
                {service.icon}
              </div>
              
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              
              <div className="service-tech-tags">
                {service.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="service-tag">{tag}</span>
                ))}
              </div>
            </TiltCard>
          ))}
        </div>

      </div>
    </section>
  );
}
