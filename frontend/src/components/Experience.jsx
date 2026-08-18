import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const Experience = ({ experience }) => {
  if (!experience || experience.length === 0) return null;

  return (
    <section id="experience">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <h2>Experience</h2>

        <div style={{ marginTop: '3rem', position: 'relative' }}>
          {/* Timeline line */}
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            style={{ position: 'absolute', left: '16px', top: 0, bottom: 0, width: '2px', background: 'rgba(34, 211, 238, 0.3)' }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {experience.map((exp, index) => (
              <motion.div 
                key={exp.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                style={{ position: 'relative', paddingLeft: '3rem' }}
              >
                {/* Timeline node */}
                <div style={{ 
                  position: 'absolute', left: '8px', top: '24px', width: '18px', height: '18px', 
                  borderRadius: '50%', background: '#0B1020', border: '2px solid #22D3EE',
                  boxShadow: '0 0 10px rgba(34, 211, 238, 0.5)', zIndex: 2
                }} />

                <div className="glass-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1.5rem', color: '#F9FAFB', marginBottom: '0.25rem' }}>{exp.position}</h3>
                      <h4 style={{ fontSize: '1.1rem', color: '#22D3EE', fontWeight: 500 }}>
                        {exp.company} <span style={{ color: '#9CA3AF' }}>• {exp.program}</span>
                      </h4>
                    </div>
                    <span className="skill-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Briefcase size={14} />
                      {exp.year}
                    </span>
                  </div>

                  <ul style={{ listStyleType: 'none', padding: 0 }}>
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} style={{ position: 'relative', paddingLeft: '1.5rem', marginBottom: '0.75rem', color: '#E5E7EB' }}>
                        <span style={{ position: 'absolute', left: 0, top: '8px', width: '6px', height: '6px', borderRadius: '50%', background: '#22D3EE' }} />
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
