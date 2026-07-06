import React from 'react';
import { CheckIcon } from './Icons';
import TiltCard from './TiltCard';

export default function Experience() {
  const experiences = [
    {
      id: 1,
      period: '2023 - PRESENT',
      role: 'Bachelor of Engineering (B.E.) - CSE',
      company: 'Sri Krishna College of Engineering and Technology',
      details: 'Building solid fundamentals in software architecture, algorithm design, data structures, and computer networking. Maintaining excellent coursework metrics with direct emphasis on relational databases and full-stack software development pipelines.',
      bullets: [
        'Engaged in hands-on laboratories for Object Oriented Programming (Java/C++)',
        'Built full-featured database schemes using SQL and JDBC connectors',
        'Participated in coding bootcamps and design-thinking projects'
      ]
    },
    {
      id: 2,
      period: '2024 - PRESENT',
      role: 'Java Full-Stack Developer',
      company: 'Digital Projects & Innovation Lab',
      details: 'Engineered responsive web applications translating complex logic designs into scalable backend solutions. Specialized in Spring Framework and modern styling interfaces.',
      bullets: [
        'Designed high-performance RESTful APIs mapping complex database joins',
        'Implemented Spring Security configurations with JWT role-based access levels',
        'Wired frontend React applications to state managers, achieving instant synchronization'
      ]
    },
    {
      id: 3,
      period: '2024 - 2025',
      role: 'Backend Architect & Developer',
      company: 'Freelance & Open Source Contributions',
      details: 'Delivered custom web applications mapping client requirements to optimized database layers and modular frontend widgets.',
      bullets: [
        'Coordinated the Art Gallery Live Bidding application synchronization architecture',
        'Managed IoT Smart City dashboard simulations using Node.js event brokers',
        'Architected agricultural risk decision engines utilizing analytical weather telemetry data streams'
      ]
    }
  ];

  return (
    <section id="experience" className="experience-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="badge badge-accent" style={{ marginBottom: '1.2rem' }}>Career Path</span>
          <h2>
            My <span className="accent-title">Timeline</span>
          </h2>
          <p>
            Bridging academic excellence with solid engineering solutions. Here is my journey in technology so far.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="timeline-container">
          <div className="timeline-line"></div>

          {experiences.map((exp, idx) => (
            <div key={exp.id} className={`timeline-item ${idx % 2 === 0 ? 'left-align' : 'right-align'}`}>
              
              {/* Timeline Center Bullet Indicator */}
              <div className="timeline-dot-wrapper">
                <div className="timeline-dot-glow"></div>
                <div className="timeline-dot"></div>
              </div>

              {/* Timeline Glass Card */}
              <TiltCard className="timeline-card glass-panel glow-card">
                <div className="timeline-card-header">
                  <span className="timeline-period">{exp.period}</span>
                  <h3>{exp.role}</h3>
                  <span className="timeline-company">{exp.company}</span>
                </div>
                
                <div className="timeline-card-body">
                  <p>{exp.details}</p>
                  
                  <ul className="timeline-bullet-list">
                    {exp.bullets.map((bullet, index) => (
                      <li key={index}>
                        <CheckIcon size={14} className="timeline-bullet-check" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
