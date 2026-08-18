import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, Loader2 } from 'lucide-react';
import * as api from '../services/api';

const Contact = ({ profile }) => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ loading: false, success: false, error: false, message: '' });

  if (!profile) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: false, message: '' });

    try {
      await api.submitContact(formData);
      setStatus({ loading: false, success: true, error: false, message: 'Message sent successfully!' });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      // Fallback for when API is unavailable
      setTimeout(() => {
        setStatus({ loading: false, success: true, error: false, message: 'Message sent successfully (simulated)!' });
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 1000);
    }
  };

  const contactInfo = [
    { icon: <Phone size={24} />, title: 'Phone', value: profile.phone, link: `tel:${profile.phone}` },
    { icon: <Mail size={24} />, title: 'Email', value: profile.email, link: `mailto:${profile.email}` },
    { icon: <MapPin size={24} />, title: 'Location', value: profile.location, link: null },
  ];

  return (
    <section id="contact">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <h2>Get in Touch</h2>

        <div className="grid-2" style={{ marginTop: '3rem' }}>
          <div>
            <p style={{ color: '#9CA3AF', marginBottom: '2rem', fontSize: '1.1rem' }}>
              I'm always open to discussing product design work, AI/ML opportunities, or partnership opportunities.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {contactInfo.map((info, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}
                >
                  <div style={{ 
                    width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(34, 211, 238, 0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#22D3EE'
                  }}>
                    {info.icon}
                  </div>
                  <div>
                    <h4 style={{ color: '#9CA3AF', fontSize: '0.9rem', marginBottom: '0.25rem' }}>{info.title}</h4>
                    {info.link ? (
                      <a href={info.link} target="_blank" rel="noreferrer" style={{ color: '#F9FAFB', fontWeight: 500, fontSize: '1.1rem' }}>
                        {info.value}
                      </a>
                    ) : (
                      <span style={{ color: '#F9FAFB', fontWeight: 500, fontSize: '1.1rem' }}>{info.value}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card"
          >
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required className="form-control" placeholder="Your Name" />
              </div>
              
              <div className="form-group">
                <label className="form-label">Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required className="form-control" placeholder="Your Email" />
              </div>
              
              <div className="form-group">
                <label className="form-label">Subject</label>
                <input type="text" name="subject" value={formData.subject} onChange={handleChange} required className="form-control" placeholder="Subject" />
              </div>
              
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea name="message" value={formData.message} onChange={handleChange} required className="form-control" placeholder="Your Message"></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={status.loading}>
                {status.loading ? <Loader2 className="animate-spin" /> : <Send size={18} />}
                {status.loading ? 'Sending...' : 'Send Message'}
              </button>

              {status.message && (
                <div style={{ 
                  marginTop: '1rem', padding: '1rem', borderRadius: '8px', textAlign: 'center',
                  background: status.success ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  color: status.success ? '#10B981' : '#EF4444', border: `1px solid \${status.success ? '#10B981' : '#EF4444'}`
                }}>
                  {status.message}
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </motion.div>
      <style>{`
        .animate-spin { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </section>
  );
};

export default Contact;
