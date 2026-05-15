import React from 'react';
import './About.css';
import { ABOUT_CONTENT } from '../data/content';

const About = () => {
  return (
    <section className="about-section container section" id="about">
      <h2 className="section-title">{ABOUT_CONTENT.title}</h2>
      <div className="about-content glass fade-in">
        <p className="about-text">
          {ABOUT_CONTENT.text}
        </p>
      </div>
    </section>
  );
};

export default About;
