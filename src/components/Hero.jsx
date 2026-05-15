import React from 'react';
import './Hero.css';
import { HERO_CONTENT } from '../data/content';

const Hero = () => {
  return (
    <section className="hero-section container fade-in" id="hero">
      <div className="hero-content">
        <h1 className="hero-title">{HERO_CONTENT.title}</h1>
        <h2 className="hero-subtitle text-accent">{HERO_CONTENT.subtitle}</h2>
        <p className="hero-description">
          {HERO_CONTENT.description}
        </p>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">{HERO_CONTENT.ctaPrimary}</a>
          <a href="#contact" className="btn btn-secondary">{HERO_CONTENT.ctaSecondary}</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
