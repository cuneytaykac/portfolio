import React from 'react';
import './Projects.css';
import { PROJECTS_CONTENT } from '../data/content';

const Projects = () => {
  return (
    <section className="projects-section container section" id="projects">
      <h2 className="section-title">{PROJECTS_CONTENT.title}</h2>
      <p className="projects-intro">
        {PROJECTS_CONTENT.intro}
      </p>
      <div className="projects-grid">
        {PROJECTS_CONTENT.projectsList.map((project, index) => (
          <div key={index} className="project-card glass fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
            {project.video && (
              <div className="project-media">
                <video 
                  src={project.video} 
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  className="project-video" 
                  onError={(e) => {
                    // Hide the video container if the video file doesn't exist yet
                    e.target.parentElement.style.display = 'none';
                  }}
                />
              </div>
            )}
            <h3 className="project-title text-accent">{project.title}</h3>
            {project.subtitle && <h4 className="project-subtitle">{project.subtitle}</h4>}
            <p className="project-desc">{project.description}</p>
            <div className="project-tech">
              <strong>Technologies:</strong>
              <ul>
                {project.tech.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
            {project.links && (
              <div className="project-links">
                {project.links.map((link, i) => (
                  <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className="btn-link">
                    {link.label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
