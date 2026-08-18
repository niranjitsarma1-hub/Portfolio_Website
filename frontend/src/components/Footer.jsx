import React from 'react';
import { Code, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const Footer = ({ profile }) => {
  if (!profile) return null;

  return (
    <footer style={{ 
      background: '#070B16', borderTop: '1px solid rgba(34, 211, 238, 0.1)', padding: '4rem 20px 2rem', marginTop: '4rem' 
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '2rem' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Niranjit<span style={{ color: '#22D3EE' }}>.</span></h2>
            <p style={{ color: '#9CA3AF', maxWidth: '300px' }}>{profile.title}</p>
          </div>
          
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href={profile.github} target="_blank" rel="noreferrer" style={{ color: '#9CA3AF' }} onMouseOver={(e) => e.target.style.color = '#22D3EE'} onMouseOut={(e) => e.target.style.color = '#9CA3AF'}>
              <GithubIcon size={20} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" style={{ color: '#9CA3AF' }} onMouseOver={(e) => e.target.style.color = '#22D3EE'} onMouseOut={(e) => e.target.style.color = '#9CA3AF'}>
              <LinkedinIcon size={20} />
            </a>
            <a href={`mailto:${profile.email}`} style={{ color: '#9CA3AF' }} onMouseOver={(e) => e.target.style.color = '#22D3EE'} onMouseOut={(e) => e.target.style.color = '#9CA3AF'}>
              <Mail size={20} />
            </a>
          </div>
          
          <div>
            <a href="/assets/Niranjit_Ranjan_Sarma_Resume.pdf" className="btn btn-outline" target="_blank" rel="noreferrer">
              Download Resume
            </a>
          </div>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '2rem', flexWrap: 'wrap', gap: '1rem', color: '#6B7280', fontSize: '0.9rem' }}>
          <p>&copy; {new Date().getFullYear()} Niranjit Ranjan Sarma. All rights reserved.</p>
          <p>Built with <span style={{ color: '#22D3EE' }}>React</span> & <span style={{ color: '#22D3EE' }}>Django</span></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
