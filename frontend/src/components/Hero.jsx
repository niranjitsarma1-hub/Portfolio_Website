import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code, Mail, ChevronDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import ParticleBackground from './ParticleBackground';

const Hero = ({ profile }) => {
  const [typingText, setTypingText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const words = [
    "Building intelligent web applications",
    "Python • HTML • CSS • JavaScript • MySQL",
    "Exploring AI & Data Science"
  ];

  useEffect(() => {
    const currentWord = words[wordIndex];
    let timeout;

    if (isDeleting) {
      timeout = setTimeout(() => {
        setTypingText(currentWord.substring(0, typingText.length - 1));
        if (typingText.length === 0) {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }, 50);
    } else {
      timeout = setTimeout(() => {
        setTypingText(currentWord.substring(0, typingText.length + 1));
        if (typingText.length === currentWord.length) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      }, 100);
    }

    return () => clearTimeout(timeout);
  }, [typingText, isDeleting, wordIndex]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } }
  };

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (!profile) return null;

  return (
    <section id="hero" style={{ height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative', padding: 0 }}>
      <ParticleBackground />
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ zIndex: 10, textAlign: 'center', maxWidth: '800px', padding: '0 20px' }}
      >
        <motion.p variants={itemVariants} style={{ color: '#22D3EE', fontWeight: 600, letterSpacing: '0.1em', marginBottom: '1rem', textTransform: 'uppercase' }}>
          Hello, I'm
        </motion.p>
        
        <motion.h1 variants={itemVariants} style={{ marginBottom: '1rem' }}>
          {profile.name}
        </motion.h1>
        
        <motion.h2 variants={itemVariants} style={{ fontSize: '1.5rem', color: '#E5E7EB', marginBottom: '1.5rem', fontWeight: 500 }}>
          {profile.title}
        </motion.h2>
        
        <motion.div variants={itemVariants} style={{ height: '40px', marginBottom: '2rem' }}>
          <span style={{ fontSize: '1.25rem', color: '#9CA3AF' }}>
            {typingText}<span className="cursor" style={{ borderRight: '2px solid #22D3EE', animation: 'blink 1s step-end infinite' }}>&nbsp;</span>
          </span>
        </motion.div>
        
        <motion.div variants={itemVariants} style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '3rem' }}>
          <button className="btn btn-primary" onClick={scrollToProjects}>
            View Projects
          </button>
          <a href="/assets/Niranjit_Ranjan_Sarma_Resume.pdf" className="btn btn-outline" target="_blank" rel="noreferrer">
            Download Resume
          </a>
        </motion.div>
        
        <motion.div variants={itemVariants} style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
          <a href={profile.github} target="_blank" rel="noreferrer" style={{ color: '#9CA3AF' }} onMouseOver={(e) => e.target.style.color = '#22D3EE'} onMouseOut={(e) => e.target.style.color = '#9CA3AF'}>
            <GithubIcon size={24} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" style={{ color: '#9CA3AF' }} onMouseOver={(e) => e.target.style.color = '#22D3EE'} onMouseOut={(e) => e.target.style.color = '#9CA3AF'}>
            <LinkedinIcon size={24} />
          </a>
          <a href={`mailto:${profile.email}`} style={{ color: '#9CA3AF' }} onMouseOver={(e) => e.target.style.color = '#22D3EE'} onMouseOut={(e) => e.target.style.color = '#9CA3AF'}>
            <Mail size={24} />
          </a>
        </motion.div>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        style={{ position: 'absolute', bottom: '40px', zIndex: 10 }}
        className="animate-bounce"
      >
        <ChevronDown size={32} color="#9CA3AF" />
      </motion.div>
      
      <style>{`
        @keyframes blink {
          0%, 100% { border-color: transparent; }
          50% { border-color: #22D3EE; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
