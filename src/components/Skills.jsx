import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TiltCard from './TiltCard';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Backend', 'Frontend', 'Database', 'Tools'];

  const skillsData = [
    // Backend
    { name: 'Java SE/EE', level: 90, category: 'Backend', desc: 'Core OOPs, Collections, Multithreading, Exception Handling' },
    { name: 'Spring Boot', level: 88, category: 'Backend', desc: 'MVC, Dependency Injection, REST APIs, JPA repositories' },
    { name: 'Spring Security', level: 80, category: 'Backend', desc: 'JWT, OAuth2, Role-based Access Rules, Authorization filters' },
    { name: 'REST APIs', level: 92, category: 'Backend', desc: 'Endpoint design, Status codes, Error payloads, Integration contracts' },
    { name: 'Hibernate / JPA', level: 85, category: 'Backend', desc: 'Entity associations, caching, transaction management' },
    
    // Frontend
    { name: 'React.js', level: 86, category: 'Frontend', desc: 'State management, hooks, custom routers, context APIs' },
    { name: 'JavaScript (ES6+)', level: 88, category: 'Frontend', desc: 'Asynchronous fetches, promises, closures, dynamic DOM' },
    { name: 'HTML5 & CSS3', level: 90, category: 'Frontend', desc: 'Responsive flexbox/grid models, transitions, keyframe animation' },
    { name: 'Tailwind CSS', level: 85, category: 'Frontend', desc: 'Utility classes, custom themes, utility grid configurations' },
    
    // Database
    { name: 'MySQL', level: 86, category: 'Database', desc: 'Relational design, foreign keys, indexing, complex query joins' },
    { name: 'PostgreSQL', level: 80, category: 'Database', desc: 'JSONB columns, subqueries, relational modeling constraints' },
    
    // Tools
    { name: 'Git & GitHub', level: 88, category: 'Tools', desc: 'Branching strategies, pull requests, cherry-picks, version controls' },
    { name: 'Postman', level: 90, category: 'Tools', desc: 'API route validation, dynamic headers, payload simulations' },
    { name: 'Maven', level: 82, category: 'Tools', desc: 'Dependency management, build lifecycle, pom settings' },
    { name: 'Docker', level: 75, category: 'Tools', desc: 'Containerization, dockerfiles, port mappings' }
  ];

  const filteredSkills = activeCategory === 'All'
    ? skillsData
    : skillsData.filter(skill => skill.category === activeCategory);

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="badge badge-accent" style={{ marginBottom: '1.2rem' }}>Expertise</span>
          <h2>
            Skills & <span className="accent-title">Proficiency</span>
          </h2>
          <p>
            An overview of the core technologies, frameworks, and developer tools I leverage to build robust digital solutions.
          </p>
        </div>

        {/* Category Filter Menu */}
        <div className="skills-filter-bar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`skills-filter-btn ${activeCategory === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid with AnimatePresence */}
        <motion.div layout className="skills-grid-layout grid-2">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map(skill => (
              <TiltCard key={skill.name} className="skill-card-tilt-wrap">
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="skill-card glass-panel glow-card"
                  style={{ height: '100%', border: 'none', background: 'transparent' }}
                >
                  <div className="skill-card-info">
                    <div className="skill-title-wrap">
                      <h4>{skill.name}</h4>
                      <span className="badge skill-category-badge">{skill.category}</span>
                    </div>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>

                  {/* Animated Progress Bar */}
                  <div className="skill-progress-track">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="skill-progress-bar"
                    />
                  </div>

                  <p className="skill-description">{skill.desc}</p>
                </motion.div>
              </TiltCard>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
