
import { useState } from 'react';
import './App.css';

import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Resume from './pages/Resume';

function App() {

  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === 'dark' ? 'light' : 'dark'
    );
  };

  return (
    <div className={`portfolio ${theme}`}>

      {/* Navigation Bar */}
      <nav className="navbar">

        <a href="#home" className="brand">
          PRIYADARRSHINI M
        </a>

        <div className="nav-links">

          <a href="#home">Home</a>

          <a href="#about">Journey</a>

          <a href="#skills">Skills</a>

          <a href="#projects">Projects</a>

          <a href="#contact">Contact</a>

          <a href="#resume">Resume</a>

          {/* Resume PDF Link */}
          <a
            href="/Priyadarrshini_M_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
          </a>

          {/* Theme Toggle */}
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle colour theme"
          >
            {theme === 'dark' ? '☀ Light' : '☾ Dark'}
          </button>

        </div>

      </nav>

      {/* Main Portfolio Content */}
      <main>

        <section id="home">
          <Home />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="skills">
          <Skills />
        </section>

        <section id="projects">
          <Projects />
        </section>


        <section id="contact">
          <Contact />
        </section>

      </main>

    </div>
  );
}

export default App;
