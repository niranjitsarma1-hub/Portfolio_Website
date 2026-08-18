import React from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';

const Skills = ({ skills }) => {
  if (!skills || skills.length === 0) return null;

  // Group skills by category
  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {});

  const getIcon = (iconName) => {
    // Basic mapping from db icon_name to Lucide component name
    // e.g. "code-2" -> Code2, "file-code" -> FileCode
    const formattedName = iconName.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join('');
    const IconComponent = LucideIcons[formattedName] || LucideIcons.Code;
    return <IconComponent size={32} color="#22D3EE" />;
  };

  return (
    <section id="skills">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <h2>Technical Skills</h2>

        {Object.entries(groupedSkills).map(([category, categorySkills], categoryIndex) => (
          <div key={category} style={{ marginTop: '3rem' }}>
            <h3 style={{ marginBottom: '1.5rem', color: '#E5E7EB', borderBottom: '1px solid rgba(34, 211, 238, 0.2)', paddingBottom: '0.5rem', display: 'inline-block' }}>
              {category}
            </h3>
            
            <div className="grid-3">
              {categorySkills.map((skill, index) => (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -8 }}
                  className="glass-card skill-card"
                  style={{ position: 'relative', overflow: 'hidden' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div className="icon-container" style={{ transition: 'transform 0.3s ease' }}>
                      {getIcon(skill.icon_name)}
                    </div>
                    {skill.proficiency_label && (
                      <span className="skill-badge">{skill.proficiency_label}</span>
                    )}
                  </div>
                  
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: '#F9FAFB' }}>{skill.name}</h4>
                  <p style={{ color: '#9CA3AF', fontSize: '0.9rem' }}>{skill.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </motion.div>
      <style>{`
        .skill-card:hover .icon-container {
          transform: rotate(10deg) scale(1.1);
        }
      `}</style>
    </section>
  );
};

export default Skills;
