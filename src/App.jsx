import './index.css';
import SpaceBackground from './components/SpaceBackground';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';

function Footer() {
  return (
    <footer className="footer">
      <div className="glow-line" />
      <p style={{ marginBottom: '0.5rem' }}>
        Crafted with <span style={{ color: '#ec4899' }}>♥</span> by{' '}
        <span style={{ color: 'var(--clr-purple)' }}>Shrinidhi N K</span>
      </p>
      <p>© 2026 · All rights reserved · kulkarnishrinidhi0001@gmail.com</p>
    </footer>
  );
}

export default function App() {
  return (
    <>
      {/* Fixed backgrounds */}
      <SpaceBackground />
      <div className="noise" />
      <CustomCursor />

      {/* Navigation */}
      <Navbar />

      {/* Main scrollable content */}
      <main className="content-layer">
        <Hero />
        <div className="glow-line" style={{ margin: '0 2rem' }} />
        <Projects />
        <div className="glow-line" style={{ margin: '0 2rem' }} />
        <Skills />
        <div className="glow-line" style={{ margin: '0 2rem' }} />
        <Education />
        <div className="glow-line" style={{ margin: '0 2rem' }} />
        <Contact />
        <Footer />
      </main>
    </>
  );
}