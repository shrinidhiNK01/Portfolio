import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GitBranch, Globe, Mail, Phone } from 'lucide-react';

const roles = ['Software Engineer', 'Full-Stack Developer', 'AI Enthusiast', 'Problem Solver'];

function TypeWriter() {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const target = roles[idx];
    let timeout;
    if (!deleting && text.length < target.length) {
      timeout = setTimeout(() => setText(target.slice(0, text.length + 1)), 80);
    } else if (!deleting && text.length === target.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(text.slice(0, -1)), 40);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setIdx((i) => (i + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, idx]);

  return (
    <span style={{ color: 'var(--clr-cyan)', fontFamily: 'var(--font-mono)', fontSize: 'clamp(1rem,2.5vw,1.25rem)' }}>
      {text}<span className="type-cursor" />
    </span>
  );
}

export default function Hero() {
  return (
    <section className="hero section" id="hero">
      <div className="grid-bg" />
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Available for opportunities
          </div>
        </motion.div>

        <motion.h1
          className="hero-name"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: 'easeOut' }}
          style={{ whiteSpace: 'nowrap' }}
        >
          SHRINIDHI N K
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{ marginBottom: '1.5rem' }}
        >
          <TypeWriter />
        </motion.div>

        <motion.p
          className="hero-desc"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
        >
          Aspiring Software Engineer focused on building scalable, production-ready systems and AI-powered applications. Passionate about writing clean code, designing robust architectures, and delivering impactful digital experiences.
        </motion.p>

        <motion.div
          className="stats-bar"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
        >
          {[
            { value: '8.79', label: 'CGPA' },
            { value: '87%', label: 'Class XII' },
            { value: '5+', label: 'Hackathons' },
            { value: '∞', label: 'Curiosity' },
          ].map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          style={{ marginTop: '2.5rem' }}
        >
          <a href="#contact" className="btn btn-primary">
            <Mail size={15} /> Get In Touch
          </a>
          <a href="#projects" className="btn btn-ghost">
            View Projects
          </a>
        </motion.div>

        <motion.div
          className="hero-social"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <a href="https://github.com/shrinidhiNK01" target="_blank" rel="noreferrer" className="social-link" aria-label="GitHub">
            <GitBranch size={18} />
          </a>
          <a href="https://www.linkedin.com/in/shrinidhi-kulkarni-804135289/" target="_blank" rel="noreferrer" className="social-link" aria-label="LinkedIn">
            <Globe size={18} />
          </a>
          <a href="https://shrinidhi-resume.netlify.app/" target="_blank" rel="noreferrer" className="social-link" aria-label="Resume">
            <Globe size={18} />
          </a>
          <a href="mailto:kulkarnishrinidhi0001@gmail.com" className="social-link" aria-label="Email">
            <Mail size={18} />
          </a>
          <a href="tel:+918310452317" className="social-link" aria-label="Phone">
            <Phone size={18} />
          </a>
        </motion.div>
      </div>

      <div className="scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-arrow" />
      </div>
    </section>
  );
}
