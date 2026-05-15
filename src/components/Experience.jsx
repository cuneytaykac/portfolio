import React from 'react';
import './Experience.css';
import { EXPERIENCE_CONTENT } from '../data/content';

const Experience = () => {
  return (
    <section className="experience-section container section" id="experience">
      <div className="experience-container">
        <div className="timeline-section">
          <h2 className="section-title">{EXPERIENCE_CONTENT.experienceTitle}</h2>
          <div className="timeline">
            {EXPERIENCE_CONTENT.experiences.map((exp, index) => (
              <div key={index} className="timeline-item fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="timeline-dot"></div>
                <div className="timeline-content glass">
                  <h3 className="role text-accent">{exp.role}</h3>
                  <div className="date">{exp.date}</div>
                  <p className="company">{exp.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="timeline-section">
          <h2 className="section-title">{EXPERIENCE_CONTENT.educationTitle}</h2>
          <div className="timeline">
            {EXPERIENCE_CONTENT.education.map((edu, index) => (
              <div key={index} className="timeline-item fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="timeline-dot"></div>
                <div className="timeline-content glass">
                  <h3 className="role text-accent">{edu.degree}</h3>
                  <div className="date">{edu.date}</div>
                  <p className="company">{edu.institution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
