import React from 'react';
import './Contact.css';
import { CONTACT_CONTENT } from '../data/content';

const Contact = () => {
  return (
    <section className="contact-section container section" id="contact">
      <h2 className="section-title">{CONTACT_CONTENT.title}</h2>
      <div className="contact-container glass fade-in">
        <div className="contact-info">
          <h3 className="contact-name text-accent">{CONTACT_CONTENT.name}</h3>
          
          <div className="contact-item">
            <span className="contact-label">{CONTACT_CONTENT.emailLabel}</span>
            <a href={`mailto:${CONTACT_CONTENT.email}`} className="contact-link">{CONTACT_CONTENT.email}</a>
          </div>
          
          <div className="contact-item">
            <span className="contact-label">{CONTACT_CONTENT.phoneLabel}</span>
            <a href={`tel:${CONTACT_CONTENT.phoneLink}`} className="contact-link">{CONTACT_CONTENT.phone}</a>
          </div>
          
          <div className="contact-item">
            <span className="contact-label">{CONTACT_CONTENT.socialLabel}</span>
            <div className="social-links">
              <a href={CONTACT_CONTENT.linkedin} target="_blank" rel="noopener noreferrer" className="social-link">{CONTACT_CONTENT.linkedinLabel}</a>
              <a href={CONTACT_CONTENT.instagram} target="_blank" rel="noopener noreferrer" className="social-link">{CONTACT_CONTENT.instagramLabel}</a>
            </div>
          </div>
        </div>
        
        <div className="contact-stat">
          <span className="stat-number">{CONTACT_CONTENT.statsNumber}</span>
          <span className="stat-label">{CONTACT_CONTENT.statsLabel}</span>
        </div>
      </div>
    </section>
  );
};

export default Contact;
