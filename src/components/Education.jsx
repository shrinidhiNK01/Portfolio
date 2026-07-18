import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Trophy } from 'lucide-react';

const education = [
  {
    degree: 'B.E. in Computer Science Engineering',
    school: 'Vidyavardhaka College of Engineering, Mysore',
    grade: '8.79',
    gradeLabel: 'CGPA / 10',
    year: '2023 – 2027',
  },
  {
    degree: 'Class XII (PUC)',
    school: 'Expert PU College, Mangalore',
    grade: '87%',
    gradeLabel: 'Percentage',
    year: '2020 – 2022',
  },
  {
    degree: 'Class X (SSLC)',
    school: 'Shri Sathya Sai Loka Seva VidyaKendra, Alike, Mangalore',
    grade: '75.6%',
    gradeLabel: 'Percentage',
    year: '2019 – 2020',
  },
];

const awards = [
  { icon: '🥉', title: '3rd Place — DevCom Advanced Python & ML Competition', sub: 'Competitive Hackathon' },
  { icon: '🏁', title: 'Finalist — PitchFest Innovation Competition', sub: 'Innovation Challenge' },
  { icon: '🇮🇳', title: 'Smart India Hackathon Participant', sub: 'National Level Hackathon' },
  { icon: '🏫', title: 'MIT Bangalore Hackathon Participant', sub: 'Technical Hackathon' },
  { icon: '💻', title: 'Active in Competitive Coding & AI-Focused Events', sub: 'Multiple National-Level Events' },
];

export default function Education() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="section" id="education">
      <div className="grid-bg" />
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="section-tag">// Academic Core & Honors</div>
          <h2 className="section-title">Education & <span>Achievements</span></h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', marginTop: '3rem' }}
          className="edu-layout">

          {/* Education Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ width: 36, height: 36, background: 'rgba(245,158,11,0.1)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <GraduationCap size={18} color="#f59e0b" />
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--clr-amber)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Academic Journey</span>
            </div>

            <div className="timeline">
              {education.map((edu, i) => (
                <motion.div
                  key={edu.school}
                  className="timeline-item"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                >
                  <div className="timeline-date">{edu.year}</div>
                  <div className="timeline-role">{edu.degree}</div>
                  <div className="timeline-org">{edu.school}</div>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'baseline',
                    gap: '0.4rem',
                    marginTop: '0.35rem',
                    padding: '0.25rem 0.75rem',
                    background: 'rgba(245,158,11,0.08)',
                    border: '1px solid rgba(245,158,11,0.2)',
                    borderRadius: '100px',
                  }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: '#f59e0b' }}>{edu.grade}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--clr-muted)' }}>{edu.gradeLabel}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Awards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ width: 36, height: 36, background: 'rgba(236,72,153,0.1)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Trophy size={18} color="#ec4899" />
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--clr-pink)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Achievements & Participations</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {awards.map((a, i) => (
                <motion.div
                  key={a.title}
                  className="award-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.09 }}
                  whileHover={{ x: 6 }}
                >
                  <div className="award-icon">{a.icon}</div>
                  <div>
                    <div className="award-title">{a.title}</div>
                    <div className="award-sub">{a.sub}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .edu-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
