import React, { useState } from 'react';
import { ExternalLinkIcon, GithubIcon, CheckIcon } from './Icons';
import SplitText from './SplitText';
import TiltCard from './TiltCard';
import artGalleryImg from '../assets/art_gallery.jpg';
import giftVoucherImg from '../assets/gift_voucher.jpg';
import farmingImg from '../assets/farming.jpg';
import smartCityImg from '../assets/smart_city.jpg';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filters = ['All', 'Spring Boot', 'React', 'Node.js', 'MySQL'];

  const projects = [
    {
      id: 1,
      title: 'Art Gallery & Auction Platform',
      shortDesc: 'A web platform enabling artists to showcase artwork and collectors to participate in live secure bidding.',
      longDesc: 'Developed an end-to-end web system where authenticated users can buy, sell, and bid on unique artworks. Implemented custom bidding synchronization models, preventing race conditions during fast-paced auction events. The platform enforces strict security guidelines through customized filters.',
      features: [
        'Reactive real-time bidding synchronization logic',
        'Spring Security role-based access controls (Artist vs. Collector)',
        'RESTful API management of dynamic artwork catalogs and auction states',
        'Secure token-based user authentication'
      ],
      tech: ['Spring Boot', 'React', 'MySQL', 'REST APIs', 'Spring Security'],
      category: ['Spring Boot', 'React', 'MySQL'],
      gradient: 'linear-gradient(135deg, #FF7A30 0%, #ff5200 100%)',
      glowColor: 'rgba(255, 122, 48, 0.4)',
      image: artGalleryImg,
      icon: (
        <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" />
          <path d="M12 8V16" />
          <path d="M8 12H16" />
        </svg>
      )
    },
    {
      id: 2,
      title: 'Gift Application System',
      shortDesc: 'Scalable order management and delivery logistics tracker for customized gift applications.',
      longDesc: 'Engineered a gift tracking system utilizing relational DB optimizations. Solves the complex workflows involved in custom selections, order status pipelines, and transaction tracking. Boosts administration efficiency by providing live metrics reports.',
      features: [
        'Streamlined multi-step gift selection and customized styling checkout flows',
        'Real-time automated status updates for order packaging and dispatch tracking',
        'Optimized MySQL tables supporting rapid queries and relational indexing',
        'REST APIs serving unified data formats to client-side state hooks'
      ],
      tech: ['Spring Boot', 'MySQL', 'REST APIs', 'React'],
      category: ['Spring Boot', 'React', 'MySQL'],
      gradient: 'linear-gradient(135deg, #2a2a2a 0%, #111 100%)',
      glowColor: 'rgba(255, 255, 255, 0.1)',
      image: giftVoucherImg,
      icon: (
        <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 12 20 22 4 22 4 12" />
          <rect x="2" y="7" width="20" height="5" />
          <line x1="12" y1="22" x2="12" y2="7" />
          <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
          <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
        </svg>
      )
    },
    {
      id: 3,
      title: 'Farming in Uncertainty',
      shortDesc: 'Decision intelligence platform translating erratic agricultural factors into risk scoring sheets.',
      longDesc: 'Architected an analytical dashboard addressing weather unpredictability for local farmers. Runs localized scenario calculations to output risk vectors, guiding grain choice and planting strategies.',
      features: [
        'Multi-level risk scoring matrices addressing climate metrics and market values',
        'Interactive charts visualizing yield estimates, weather models, and risk graphs',
        'Optimized Spring Boot controllers returning fast simulation outcomes',
        'Clean REST API integrations for real-time sensor streams mapping soil hydration'
      ],
      tech: ['Spring Boot', 'React', 'REST APIs', 'Data Modeling'],
      category: ['Spring Boot', 'React'],
      gradient: 'linear-gradient(135deg, #FF7A30 0%, #e06016 100%)',
      glowColor: 'rgba(255, 122, 48, 0.3)',
      image: farmingImg,
      icon: (
        <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          <path d="M2 12h20" />
        </svg>
      )
    },
    {
      id: 4,
      title: 'Digital Twin of a Smart City',
      shortDesc: 'IoT integration layout analyzing urban flow patterns to yield traffic and power routing grids.',
      longDesc: 'Constructed a city grid visualization mock. Incorporates simulated sensor inputs tracking flow rates of grid paths, deploying predictive engines to optimize traffic light offsets and building energy targets.',
      features: [
        'Constructed custom IoT broker mocks feeding continuous sensor parameters',
        'Formulated routing algorithms yielding optimal path selections during peak hours',
        'Responsive telemetry canvas reporting grids load levels and active bottlenecks',
        'Scalable Node.js / Express server structure managing connected data streams'
      ],
      tech: ['Node.js', 'Express.js', 'React', 'MySQL', 'IoT Simulation'],
      category: ['Node.js', 'React', 'MySQL'],
      gradient: 'linear-gradient(135deg, #181818 0%, #050505 100%)',
      glowColor: 'rgba(255, 255, 255, 0.08)',
      image: smartCityImg,
      icon: (
        <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="2" ry="2" />
          <rect x="6" y="6" width="4" height="4" />
          <rect x="14" y="6" width="4" height="4" />
          <rect x="14" y="14" width="4" height="4" />
          <rect x="6" y="14" width="4" height="4" />
        </svg>
      )
    },
  ];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category.includes(activeFilter));

  return (
    <section id="projects" className="projects-section">
      <div className="container">

        {/* Section Header */}
        <div className="section-header">
          <span className="badge badge-accent" style={{ marginBottom: '1.2rem' }}>Our Work</span>
          <h2>
            <SplitText
              text="Featured"
              className="inline-block"
              delay={50}
              duration={0.6}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-100px"
              textAlign="center"
            />{' '}
            <SplitText
              text="Projects"
              className="accent-title inline-block"
              delay={50}
              duration={0.6}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-100px"
              textAlign="center"
            />
          </h2>
          <p>
            Explore case studies of custom platforms, web applications, and decision systems.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="projects-filter-bar">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`project-filter-btn ${activeFilter === filter ? 'active' : ''}`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid-layout">
          {filteredProjects.map(project => (
            <TiltCard key={project.id} className="case-study-card glass-panel glow-card">
              <div className="case-card-banner" style={{
                backgroundImage: project.image ? `url(${project.image})` : project.gradient,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}>
                <div className="case-banner-glow" style={{ background: project.glowColor }}></div>
                <div className="case-card-icon">
                  {project.icon}
                </div>
              </div>

              <div className="case-card-body">
                <div className="case-tech-list">
                  {project.tech.slice(0, 3).map((t, idx) => (
                    <span key={idx} className="badge badge-accent">{t}</span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="badge">+{project.tech.length - 3}</span>
                  )}
                </div>

                <h3>{project.title}</h3>
                <p>{project.shortDesc}</p>

                <div className="case-card-actions">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="btn btn-secondary btn-sm"
                  >
                    View Case Study
                  </button>
                  <a
                    href="https://github.com/pravinsundarrajan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="case-github-link"
                    aria-label={`View code for ${project.title}`}
                  >
                    <GithubIcon size={20} />
                  </a>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>

      {/* Details Modal */}
      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-content glass-panel" onClick={e => e.stopPropagation()}>

            <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close Modal">
              ✕
            </button>

            <div className="modal-header-banner" style={{
              backgroundImage: selectedProject.image ? `url(${selectedProject.image})` : selectedProject.gradient,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}>
              <div className="case-banner-glow" style={{ background: selectedProject.glowColor }}></div>
              <div className="modal-header-icon">
                {selectedProject.icon}
              </div>
            </div>

            <div className="modal-body">
              <span className="modal-meta">Case Showcase</span>
              <h2>{selectedProject.title}</h2>

              <div className="modal-tech-grid">
                {selectedProject.tech.map((t, idx) => (
                  <span key={idx} className="badge badge-accent">{t}</span>
                ))}
              </div>

              <div className="modal-desc-section">
                <h3>Overview</h3>
                <p>{selectedProject.longDesc}</p>
              </div>

              <div className="modal-features-section">
                <h3>Key Architecture Deliverables</h3>
                <ul className="modal-features-list">
                  {selectedProject.features.map((feat, idx) => (
                    <li key={idx}>
                      <CheckIcon size={16} className="feature-check" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="modal-footer-actions">
                <a
                  href="https://github.com/pravinsundarrajan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <GithubIcon size={18} />
                  <span>View Source Repository</span>
                </a>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="btn btn-secondary"
                >
                  Close Case Study
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
