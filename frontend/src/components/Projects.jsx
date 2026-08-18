import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

const Projects = ({ projects }) => {
  const [selectedProject, setSelectedProject] = useState(null);

  if (!projects || projects.length === 0) return null;

  const featuredProjects = projects.filter(p => p.is_featured);
  const otherProjects = projects.filter(p => !p.is_featured);

  return (
    <section id="projects">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <h2>Featured Projects</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
          {featuredProjects.map(project => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              isFeatured={true} 
              onClick={setSelectedProject} 
            />
          ))}
          
          {otherProjects.map(project => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              isFeatured={false} 
              onClick={setSelectedProject} 
            />
          ))}
        </div>
      </motion.div>

      <ProjectModal 
        project={selectedProject} 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </section>
  );
};

export default Projects;
