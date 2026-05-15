import React from 'react';
import './Skills.css';
import { SKILLS_CONTENT } from '../data/content';

const Skills = () => {
  return (
    <section className="skills-section container section" id="skills">
      <h2 className="section-title">{SKILLS_CONTENT.title}</h2>
      <div className="skills-grid">
        {SKILLS_CONTENT.categories.map((category, index) => (
          <div key={index} className="skill-card glass fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
            <h3 className="skill-title text-accent">{category.title}</h3>
            <ul className="skill-list">
              {category.skills.map((skill, i) => (
                <li key={i}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
