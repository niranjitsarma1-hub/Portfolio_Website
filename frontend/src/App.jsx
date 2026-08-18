import React from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from './hooks/usePortfolio';

import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const { profile, skills, experience, projects, certifications, education, loading } = usePortfolio();

  if (loading) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0B1020', color: '#22D3EE' }}>
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          style={{ width: '50px', height: '50px', border: '3px solid transparent', borderTopColor: '#22D3EE', borderBottomColor: '#22D3EE', borderRadius: '50%' }}
        />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <ScrollProgress />
      <Navbar />
      
      <main>
        <Hero profile={profile} />
        <About profile={profile} />
        <Skills skills={skills} />
        <Experience experience={experience} />
        <Projects projects={projects} />
        <Certifications certifications={certifications} />
        <Education education={education} />
        <Contact profile={profile} />
      </main>
      
      <Footer profile={profile} />
    </motion.div>
  );
}

export default App;
