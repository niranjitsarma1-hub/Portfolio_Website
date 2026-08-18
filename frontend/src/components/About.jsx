import React from 'react';
import { motion } from 'framer-motion';
import AnimatedCounter from './AnimatedCounter';

const About = ({ profile }) => {
  if (!profile) return null;

  const stats = [
    { value: 2026, label: "Graduation Year", suffix: "" },
    { value: 7.3, label: "CGPA", suffix: "", decimals: 1 },
    { value: 2, label: "Featured Projects", suffix: "+" },
    { value: 3, label: "Certifications", suffix: "+" },
  ];

  return (
    <section id="about">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2>About Me</h2>
        
        <div className="grid-2" style={{ marginTop: '2rem' }}>
          <div>
            <div style={{ fontSize: '1.1rem', color: '#E5E7EB', lineHeight: 1.8 }}>
              {profile.bio.split('. ').map((sentence, index, array) => (
                <p key={index} style={{ marginBottom: '1rem' }}>
                  {sentence}{index < array.length - 1 ? '.' : ''}
                </p>
              ))}
            </div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="glass-card" 
              style={{ padding: '1rem', position: 'relative', overflow: 'hidden' }}
            >
              <div style={{
                position: 'absolute', top: '-50%', left: '-50%', width: '200%', height: '200%',
                background: 'radial-gradient(circle, rgba(34,211,238,0.1) 0%, transparent 50%)',
                zIndex: 0, pointerEvents: 'none'
              }} />
              <img 
                src="/assets/profile.png" 
                alt="Niranjit Ranjan Sarma" 
                style={{ borderRadius: '12px', width: '100%', maxWidth: '350px', position: 'relative', zIndex: 1, objectFit: 'cover' }}
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </motion.div>
          </div>
        </div>

        <div className="grid-auto" style={{ marginTop: '4rem' }}>
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-card"
              style={{ textAlign: 'center', padding: '1.5rem' }}
            >
              <h3 style={{ fontSize: '2.5rem', color: '#22D3EE', marginBottom: '0.5rem' }}>
                <AnimatedCounter end={stat.value} suffix={stat.suffix} decimals={stat.decimals || 0} />
              </h3>
              <p style={{ color: '#9CA3AF', fontWeight: 500 }}>{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default About;
