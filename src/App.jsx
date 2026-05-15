import React, { useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { GLOBAL_CONTENT } from './data/content';
import './App.css';

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.fade-in').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="bg-blob"></div>
      <div className="bg-blob secondary"></div>
      
      <header className="header glass">
        <nav className="nav-container">
          <div className="logo">{GLOBAL_CONTENT.logo}</div>
          <div className="nav-links">
            <a href="#about">{GLOBAL_CONTENT.nav.about}</a>
            <a href="#skills">{GLOBAL_CONTENT.nav.skills}</a>
            <a href="#experience">{GLOBAL_CONTENT.nav.experience}</a>
            <a href="#projects">{GLOBAL_CONTENT.nav.projects}</a>
            <a href="#contact">{GLOBAL_CONTENT.nav.contact}</a>
          </div>
        </nav>
      </header>

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} {GLOBAL_CONTENT.footer}</p>
      </footer>
    </>
  );
}

export default App;
