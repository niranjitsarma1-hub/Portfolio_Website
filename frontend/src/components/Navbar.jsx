import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: 'hero' },
    { name: 'About', href: 'about' },
    { name: 'Skills', href: 'skills' },
    { name: 'Experience', href: 'experience' },
    { name: 'Projects', href: 'projects' },
    { name: 'Certifications', href: 'certifications' },
    { name: 'Education', href: 'education' },
    { name: 'Contact', href: 'contact' },
  ];

  const scrollToSection = (id) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 50,
      transition: 'all 0.3s ease',
      padding: isScrolled ? '1rem 2rem' : '1.5rem 2rem',
      background: isScrolled ? 'rgba(11, 16, 32, 0.8)' : 'transparent',
      backdropFilter: isScrolled ? 'blur(10px)' : 'none',
      borderBottom: isScrolled ? '1px solid rgba(34, 211, 238, 0.1)' : 'none'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 800, cursor: 'pointer' }} onClick={() => scrollToSection('hero')}>
          Niranjit<span style={{ color: '#22D3EE' }}>.</span>
        </div>
        
        {/* Desktop Nav */}
        <div style={{ display: 'flex', gap: '1.5rem' }} className="desktop-nav">
          {navLinks.map((link) => (
            <button 
              key={link.name} 
              onClick={() => scrollToSection(link.href)}
              style={{ background: 'none', border: 'none', color: '#E5E7EB', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500 }}
              onMouseOver={(e) => e.target.style.color = '#22D3EE'}
              onMouseOut={(e) => e.target.style.color = '#E5E7EB'}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="mobile-nav-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{ background: 'none', border: 'none', color: '#F9FAFB', cursor: 'pointer' }}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween' }}
            style={{
              position: 'fixed', top: 0, right: 0, bottom: 0, width: '75%',
              background: '#0B1020', borderLeft: '1px solid rgba(34, 211, 238, 0.2)',
              padding: '5rem 2rem', display: 'flex', flexDirection: 'column', gap: '2rem', zIndex: -1
            }}
          >
            {navLinks.map((link) => (
              <button 
                key={link.name} 
                onClick={() => scrollToSection(link.href)}
                style={{ background: 'none', border: 'none', color: '#F9FAFB', fontSize: '1.2rem', textAlign: 'left', fontWeight: 600 }}
              >
                {link.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 769px) {
          .mobile-nav-toggle { display: none !important; }
        }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
