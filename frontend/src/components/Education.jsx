import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';

const Education = ({ education }) => {
  if (!education || education.length === 0) return null;

  return (
    <section id="education">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <h2>Education</h2>

        <div style={{ marginTop: '3rem', position: 'relative' }}>
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            style={{ position: 'absolute', left: '20px', top: 0, bottom: 0, width: '2px', background: 'rgba(34, 211, 238, 0.3)' }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {education.map((edu, index) => (
              <motion.div 
                key={edu.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                style={{ position: 'relative', paddingLeft: '4rem' }}
              >
                <div style={{ 
                  position: 'absolute', left: '0', top: '0', width: '42px', height: '42px', 
                  borderRadius: '50%', background: '#0B1020', border: '2px solid #22D3EE',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 0 15px rgba(34, 211, 238, 0.3)', zIndex: 2, color: '#22D3EE'
                }}>
                  <GraduationCap size={20} />
                </div>

                <div className="glass-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1.4rem', color: '#F9FAFB', marginBottom: '0.5rem' }}>{edu.degree}</h3>
                      <h4 style={{ fontSize: '1.1rem', color: '#E5E7EB', fontWeight: 500, marginBottom: '0.5rem' }}>{edu.institution}</h4>
                      <div style={{ display: 'flex', gap: '1rem', color: '#9CA3AF', fontSize: '0.9rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><MapPin size={14} /> {edu.location}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Calendar size={14} /> {edu.year_of_passing}</span>
                      </div>
                    </div>
                    
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ background: 'rgba(34, 211, 238, 0.1)', padding: '0.5rem 1rem', borderRadius: '8px', display: 'inline-block' }}>
                        <span style={{ color: '#9CA3AF', fontSize: '0.8rem', display: 'block', marginBottom: '0.25rem' }}>{edu.grade_type}</span>
                        <span style={{ color: '#22D3EE', fontWeight: 700, fontSize: '1.2rem' }}>{edu.grade}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Education;
