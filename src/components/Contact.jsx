import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, GitBranch, Globe, MapPin, Send, CheckCircle, Phone } from 'lucide-react';

export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      // We are using Web3Forms because Render Free Tier blocks outbound SMTP connections.
      // This sends the email directly from the frontend!
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: "b95d7d5b-3d30-4a07-b79c-ee778f88f718",
          name: form.name,
          email: form.email,
          message: form.message
        })
      });
      
      if (response.ok) {
        setSent(true);
      } else {
        setError('Failed to send message. Please try again.');
      }
    } catch (err) {
      setError('Network error. Please make sure the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="section-tag">// Get In Touch</div>
          <h2 className="section-title">Let's Build <span>Something</span></h2>
          <p className="section-sub">Open to internships, collaborations, and full-time roles. Let's connect!</p>
        </motion.div>

        <div className="contact-grid">
          {/* Info */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <a href="mailto:kulkarnishrinidhi0001@gmail.com" className="contact-item">
              <div className="contact-icon"><Mail size={20} /></div>
              <div>
                <div className="contact-label">Email</div>
                <div className="contact-value">kulkarnishrinidhi0001@gmail.com</div>
              </div>
            </a>
            <a href="tel:+918310452317" className="contact-item">
              <div className="contact-icon" style={{ background: 'rgba(16,185,129,0.1)', color: '#10b981' }}>
                <Phone size={20} />
              </div>
              <div>
                <div className="contact-label">Phone</div>
                <div className="contact-value">+91 83104 52317</div>
              </div>
            </a>
            <a href="https://github.com/shrinidhiNK01" target="_blank" rel="noreferrer" className="contact-item">
              <div className="contact-icon" style={{ background: 'rgba(255,255,255,0.05)', color: 'white' }}>
                <GitBranch size={20} />
              </div>
              <div>
                <div className="contact-label">GitHub</div>
                <div className="contact-value">github.com/shrinidhiNK01</div>
              </div>
            </a>
            <a href="https://www.linkedin.com/in/shrinidhi-kulkarni-804135289/" target="_blank" rel="noreferrer" className="contact-item">
              <div className="contact-icon" style={{ background: 'rgba(59,130,246,0.1)', color: '#3b82f6' }}>
                <Globe size={20} />
              </div>
              <div>
                <div className="contact-label">LinkedIn</div>
                <div className="contact-value">shrinidhi-kulkarni</div>
              </div>
            </a>
            <div className="contact-item" style={{ cursor: 'default' }}>
              <div className="contact-icon" style={{ background: 'rgba(139,92,246,0.1)', color: '#8b5cf6' }}>
                <MapPin size={20} />
              </div>
              <div>
                <div className="contact-label">Location</div>
                <div className="contact-value">Mysuru, Karnataka, India</div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {sent ? (
              <div style={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1rem',
                padding: '3rem',
                background: 'rgba(10,15,30,0.6)',
                border: '1px solid rgba(16,185,129,0.3)',
                borderRadius: 20,
                textAlign: 'center',
              }}>
                <CheckCircle size={48} color="#10b981" />
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>Message Sent!</div>
                <div style={{ color: 'var(--clr-muted)', fontSize: '0.88rem' }}>I'll get back to you as soon as possible.</div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}
                style={{ background: 'rgba(10,15,30,0.6)', border: '1px solid var(--clr-border)', borderRadius: 20, padding: '2rem', backdropFilter: 'blur(12px)' }}
              >
                <div className="form-field">
                  <label className="form-label">Name</label>
                  <input className="form-input" type="text" placeholder="Your name" required
                    value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="form-field">
                  <label className="form-label">Email</label>
                  <input className="form-input" type="email" placeholder="your@email.com" required
                    value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>
                <div className="form-field">
                  <label className="form-label">Message</label>
                  <textarea className="form-textarea" placeholder="Tell me about your project or opportunity..." required
                    value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                </div>
                {error && <div style={{ color: '#ef4444', fontSize: '0.9rem', marginBottom: '1rem' }}>{error}</div>}
                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
                  <Send size={15} /> {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
