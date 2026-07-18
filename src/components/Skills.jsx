import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const skillGroups = [
  {
    label: 'Languages',
    color: '#8b5cf6',
    items: ['C++', 'Python', 'JavaScript', 'SQL'],
  },
  {
    label: 'Core Skills',
    color: '#06b6d4',
    items: ['Data Structures & Algorithms', 'Object-Oriented Programming (OOP)', 'Operating Systems', 'Computer Networks', 'Database Management Systems'],
  },
  {
    label: 'Web Technologies & Frameworks',
    color: '#10b981',
    items: ['HTML', 'CSS', 'JavaScript', 'ReactJS', 'FastAPI'],
  },
  {
    label: 'Tools & Platforms',
    color: '#f59e0b',
    items: ['Git', 'GitHub', 'PostgreSQL', 'MongoDB', 'Postman', 'AWS'],
  },
];

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  return (
    <section className="section" id="skills">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="section-tag">// Technical Matrix</div>
          <h2 className="section-title">The <span>Toolbox</span></h2>
          <p className="section-sub">A continuously expanding stack — from low-level C++ to cloud-deployed AI services.</p>
        </motion.div>

        <div className="skills-container">
          {skillGroups.map((group, gi) => (
            <div key={group.label} className="skills-group">
              <div className="skills-group-title" style={{ color: group.color }}>
                {group.label}
              </div>
              <div className="skills-list">
                {group.items.map((item, ii) => (
                  <motion.div
                    key={item}
                    className="skill-chip"
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: gi * 0.05 + ii * 0.04 }}
                    whileHover={{ y: -4 }}
                  >
                    <span
                      className="skill-chip-dot"
                      style={{ background: group.color }}
                    />
                    {item}
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
