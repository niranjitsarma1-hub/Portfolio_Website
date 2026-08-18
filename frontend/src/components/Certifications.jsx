import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const Certifications = ({ certifications }) => {
  if (!certifications || certifications.length === 0) return null;

  return (
    <section id="certifications">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <h2>Certifications</h2>

        <div className="grid-2" style={{ marginTop: '3rem' }}>
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, boxShadow: '0 10px 30px -10px rgba(34, 211, 238, 0.3)' }}
              className="glass-card"
              style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}
            >
              <div style={{ background: 'rgba(34, 211, 238, 0.1)', padding: '1rem', borderRadius: '12px', color: '#22D3EE' }}>
                <Award size={28} />
              </div>
              
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontSize: '1.1rem', color: '#F9FAFB', lineHeight: 1.4 }}>{cert.name}</h3>
                </div>
                
                <p style={{ color: '#9CA3AF', fontSize: '0.9rem', margin: 0 }}>
                  {cert.organization} <span style={{ color: '#4B5563', margin: '0 0.5rem' }}>•</span> <span style={{ color: '#22D3EE' }}>{cert.year}</span>
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Certifications;
