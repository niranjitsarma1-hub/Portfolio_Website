import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const ProjectModal = ({ project, isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && project && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{ position: 'absolute', inset: 0, background: 'rgba(0, 0, 0, 0.8)', backdropFilter: 'blur(5px)' }}
          />
          
          <motion.div
            layoutId={`project-\${project.id}`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            style={{
              position: 'relative', width: '100%', maxWidth: '800px', maxHeight: '90vh',
              background: '#0B1020', border: '1px solid rgba(34, 211, 238, 0.3)', borderRadius: '16px',
              overflowY: 'auto', padding: '2rem', zIndex: 101,
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
            }}
          >
            <button onClick={onClose} style={{
              position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'rgba(34, 211, 238, 0.1)',
              border: 'none', color: '#22D3EE', width: '32px', height: '32px', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s'
            }} onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(34, 211, 238, 0.2)'; e.currentTarget.style.transform = 'scale(1.1)'; }}
               onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(34, 211, 238, 0.1)'; e.currentTarget.style.transform = 'scale(1)'; }}>
              <X size={20} />
            </button>

            <div style={{ marginBottom: '2rem', paddingRight: '2rem' }}>
              <h2 style={{ fontSize: '2rem', color: '#F9FAFB', marginBottom: '0.5rem', marginTop: 0 }}>{project.title}</h2>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <span style={{ color: '#22D3EE', fontWeight: 600 }}>{project.year}</span>
                <div style={{ height: '4px', width: '4px', borderRadius: '50%', background: '#4B5563' }} />
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {project.technologies.map((tech, i) => (
                    <span key={i} style={{ color: '#9CA3AF', fontSize: '0.9rem' }}>{tech}{i < project.technologies.length - 1 ? ',' : ''}</span>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <section>
                <h3 style={{ color: '#E5E7EB', marginBottom: '0.75rem', fontSize: '1.25rem' }}>Overview</h3>
                <p style={{ color: '#9CA3AF', lineHeight: 1.6 }}>{project.description}</p>
              </section>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                <section style={{ background: 'rgba(34, 211, 238, 0.03)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(34, 211, 238, 0.1)' }}>
                  <h3 style={{ color: '#E5E7EB', marginBottom: '0.75rem', fontSize: '1.1rem' }}>The Problem</h3>
                  <p style={{ color: '#9CA3AF', fontSize: '0.95rem' }}>{project.problem}</p>
                </section>

                <section style={{ background: 'rgba(34, 211, 238, 0.03)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(34, 211, 238, 0.1)' }}>
                  <h3 style={{ color: '#E5E7EB', marginBottom: '0.75rem', fontSize: '1.1rem' }}>The Solution</h3>
                  <p style={{ color: '#9CA3AF', fontSize: '0.95rem' }}>{project.solution}</p>
                </section>
              </div>

              <section>
                <h3 style={{ color: '#E5E7EB', marginBottom: '1rem', fontSize: '1.25rem' }}>Key Features</h3>
                <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
                  {project.features.map((feature, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: '#D1D5DB' }}>
                      <CheckCircle2 size={18} color="#22D3EE" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span style={{ fontSize: '0.95rem' }}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
              
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '2rem' }}>
                {project.github_url && project.github_url !== '#' && (
                  <a href={project.github_url} target="_blank" rel="noreferrer" className="btn btn-primary">
                    <GithubIcon size={18} /> GitHub Source
                  </a>
                )}
                {project.live_url && project.live_url !== '#' && (
                  <a href={project.live_url} target="_blank" rel="noreferrer" className="btn btn-outline">
                    <ExternalLink size={18} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
