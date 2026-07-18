import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Globe, GitBranch } from 'lucide-react';

const projects = [
  {
    id: '01',
    label: 'PRODUCTION LEVEL',
    title: 'National Civic Governance & AI Accountability Platform',
    desc: 'Developed a national-scale civic governance platform enabling citizens to report public issues, monitor grievance resolution, and analyse government service efficiency through real-time analytics. Engineered scalable full-stack architecture with secure REST APIs, AI-driven sentiment analysis, role-based access control, and cloud-integrated data management using React, FastAPI, SQL, and modern deployment tools. Designed transparency-focused modules for historical governance tracking, department performance analytics, and large-scale citizen engagement.',
    tags: ['React', 'FastAPI', 'SQL', 'REST APIs', 'AI Sentiment Analysis', 'Role-Based Access Control'],
    accent: 'linear-gradient(90deg, #8b5cf6, #6366f1)',
    color: '#8b5cf6',
    link: '#',
    github: '#',
  },
  {
    id: '02',
    label: 'INTELLIGENT SYSTEMS',
    title: 'Real-Time Voice-Preserving Speech Translation System',
    desc: 'Developed an AI-powered multilingual speech-to-speech translation system that translates live speech while preserving the speaker\'s voice identity and emotional tone. Integrated Whisper, NLLB, XTTS-v2, and WavLM for speech recognition, language detection, emotion recognition, machine translation, and voice cloning. Designed a scalable stack with React.js, FastAPI, WebRTC, Redis, and Docker for low-latency multilingual communication.',
    tags: ['Whisper', 'NLLB', 'XTTS-v2', 'WavLM', 'WebRTC', 'Redis', 'Docker', 'FastAPI'],
    accent: 'linear-gradient(90deg, #06b6d4, #3b82f6)',
    color: '#06b6d4',
    link: '#',
    github: '#',
  },
  {
    id: '03',
    label: 'MULTI-AGENT AI',
    title: 'Enterprise Multi-Agent AI Research Platform',
    desc: 'Built a multi-agent orchestration system with async sliding-window rate limiting, embedding caching, and model routing across Gemini 2.5 Flash and Gemma 3-27B for high-throughput AI workloads.',
    tags: ['Gemini API', 'Python', 'AsyncIO', 'Redis', 'Rate Limiting', 'LangGraph'],
    accent: 'linear-gradient(90deg, #10b981, #06b6d4)',
    color: '#10b981',
    link: '#',
    github: '#',
  },
  {
    id: '04',
    label: 'PRECISION FARMING',
    title: 'KrishiMitra — AI Farm Intelligence Dashboard',
    desc: 'Created a precision farming dashboard providing AI-driven crop recommendations, soil analytics, weather integration, and market price tracking for small-scale Indian farmers.',
    tags: ['React', 'Recharts', 'OpenWeather API', 'Gemini AI', 'Node.js'],
    accent: 'linear-gradient(90deg, #f59e0b, #ef4444)',
    color: '#f59e0b',
    link: '#',
    github: 'https://github.com/shrinidhiNK01',
  },
  {
    id: '05',
    label: 'HEALTHCARE OPERATIONS',
    title: 'MediFlow AI — Hospital Management System',
    desc: 'Engineered a comprehensive hospital operations and patient flow command center. Integrated a FastAPI backend with a Vite React frontend, featuring real-time data sync, doctor-patient scheduling, and an AI-assisted diagnostic interface.',
    tags: ['FastAPI', 'React', 'SQLite', 'WebSockets', 'Python', 'Tailwind CSS'],
    accent: 'linear-gradient(90deg, #ec4899, #8b5cf6)',
    color: '#ec4899',
    link: '#',
    github: 'https://github.com/shrinidhiNK01',
  },
];

function ProjectCard({ project, index }) {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });
  return (
    <motion.div
      ref={ref}
      className="project-card"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: 'easeOut' }}
    >
      <div className="project-accent" style={{ background: project.accent }} />
      <div className="project-number" style={{ color: project.color }}>
        PROJECT {project.id} // {project.label}
      </div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-desc">{project.desc}</p>
      <div className="project-tags">
        {project.tags.map((t) => (
          <span key={t} className="project-tag">{t}</span>
        ))}
      </div>
      <div className="project-links">
        <a href={project.github} className="project-link">
          <GitBranch size={13} /> Source
        </a>
        <a href={project.link} className="project-link">
          <Globe size={13} /> Live Demo
        </a>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  return (
    <section className="section" id="projects" style={{ position: 'relative' }}>
      <div className="grid-bg" />
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="section-tag">// Core Deployments</div>
          <h2 className="section-title">Projects That <span>Ship</span></h2>
          <p className="section-sub">Production-grade systems built with real-world constraints — performance, security, and scalability at the core.</p>
        </motion.div>
        <div className="projects-grid">
          {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}
