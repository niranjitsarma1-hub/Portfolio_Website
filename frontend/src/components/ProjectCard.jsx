import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Info } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const ProjectCard = ({ project, onClick, isFeatured }) => {
  return (
    <motion.div
      layoutId={`project-\${project.id}`}
      whileHover={{ y: -8 }}
      className="glass-card project-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative',
        padding: isFeatured ? '3rem' : '2rem',
        gridColumn: isFeatured ? '1 / -1' : 'auto',
        background: isFeatured ? 'linear-gradient(145deg, rgba(17,24,39,0.9) 0%, rgba(17,24,39,0.5) 100%)' : 'rgba(17, 24, 39, 0.7)',
        borderColor: isFeatured ? 'rgba(34, 211, 238, 0.4)' : 'rgba(34, 211, 238, 0.15)',
        boxShadow: isFeatured ? '0 10px 30px -10px rgba(34, 211, 238, 0.2)' : 'none'
      }}
    >
      {isFeatured && (
        <span style={{ 
          position: 'absolute', top: '-12px', right: '2rem', 
          background: 'linear-gradient(90deg, #22D3EE, #0284C7)', color: '#000', 
          padding: '4px 12px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.05em' 
        }}>
          FEATURED PROJECT
        </span>
      )}

      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: isFeatured ? '2rem' : '1.5rem', color: '#F9FAFB', maxWidth: '85%' }}>{project.title}</h3>
          <span style={{ color: '#9CA3AF', fontSize: '0.9rem', fontWeight: 500 }}>{project.year}</span>
        </div>

        <p style={{ 
          color: '#E5E7EB', marginBottom: '1.5rem', 
          display: '-webkit-box', WebkitLineClamp: isFeatured ? 4 : 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' 
        }}>
          {project.description}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
          {project.technologies.slice(0, isFeatured ? project.technologies.length : 3).map((tech, i) => (
            <span key={i} style={{ 
              background: 'rgba(34, 211, 238, 0.05)', color: '#22D3EE', 
              padding: '4px 10px', borderRadius: '6px', fontSize: '0.8rem', border: '1px solid rgba(34, 211, 238, 0.2)' 
            }}>
              {tech}
            </span>
          ))}
          {!isFeatured && project.technologies.length > 3 && (
            <span style={{ padding: '4px 10px', color: '#9CA3AF', fontSize: '0.8rem' }}>+{project.technologies.length - 3} more</span>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
        <button className="btn btn-primary" onClick={() => onClick(project)} style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
          <Info size={16} /> Details
        </button>
        {project.github_url && project.github_url !== '#' && (
          <a href={project.github_url} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
            <GithubIcon size={16} /> GitHub
          </a>
        )}
        {project.live_url && project.live_url !== '#' && (
          <a href={project.live_url} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
            <ExternalLink size={16} /> Demo
          </a>
        )}
      </div>
      
      <style>{`
        .project-card:hover {
          border-color: #22D3EE !important;
          box-shadow: 0 10px 30px -10px rgba(34, 211, 238, 0.4) !important;
        }
      `}</style>
    </motion.div>
  );
};

export default ProjectCard;
