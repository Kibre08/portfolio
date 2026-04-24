import React, { useState, useEffect } from 'react';
import { Mail, ExternalLink, Code2, Database, Layout, Terminal, Sun, Moon } from 'lucide-react';
import './index.css';

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };
  return (
    <>
      <div className="bg-gradient-1"></div>
      <div className="bg-gradient-2"></div>

      {/* Navigation */}
      <nav style={{ padding: '2rem 0', borderBottom: '1px solid var(--card-border)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-primary)' }}>
            Kibre Moges Liqu<span style={{ color: 'var(--accent-color)' }}>.</span>
          </div>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <button 
              onClick={toggleTheme} 
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.5rem' }}
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <a href="#experience" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: '500' }}>Experience</a>
            <a href="#projects" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: '500' }}>Projects</a>
            <a href="#skills" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: '500' }}>Skills</a>
            <a href="#contact" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: '500' }}>Contact</a>
          </div>
        </div>
      </nav>

      <main className="container">
        {/* Hero Section */}
        <section style={{ padding: '5rem 0 4rem 0' }} className="animate-fade-in">
          <div style={{ display: 'flex', gap: '3rem', alignItems: 'center', justifyContent: 'space-between' }} className="hero-container">
            {/* Profile Picture */}
            <div style={{ flexShrink: 0 }}>
              <div style={{ width: '180px', height: '180px', borderRadius: '50%', background: 'linear-gradient(45deg, #10B981, #3B82F6)', padding: '4px', boxShadow: '0 0 30px rgba(16, 185, 129, 0.3)' }}>
                <img 
                  src="/profile.png" 
                  alt="Kibre Moges" 
                  style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', background: '#1E293B' }} 
                  onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                />
                <div style={{ display: 'none', width: '100%', height: '100%', borderRadius: '50%', background: '#1E293B', alignItems: 'center', justifyContent: 'center', color: '#94A3B8', fontSize: '3rem', fontWeight: 'bold' }}>
                  KL
                </div>
              </div>
            </div>

            <div style={{ flex: 1 }} className="hero-text">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(16, 185, 129, 0.1)', padding: '0.5rem 1rem', borderRadius: '20px', border: '1px solid rgba(16, 185, 129, 0.2)', marginBottom: '1.5rem' }}>
                <Terminal size={16} color="#10B981" />
                <span style={{ fontSize: '0.85rem', fontWeight: '600', color: '#10B981', textTransform: 'uppercase', letterSpacing: '1px' }}>Available for Hire</span>
              </div>
              
              <h1 className="text-gradient" style={{ fontSize: '3.5rem', fontWeight: '800', lineHeight: '1.1', marginBottom: '1.5rem' }}>
                Building digital ecosystems from backend to browser.
              </h1>
              
              <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '600px' }}>
                Hi, I'm <strong>Kibre Moges Liqu</strong>. A Computer Science graduate from St. Mary's University and Full Stack Engineer specializing in React, Node.js, and backend infrastructure.
              </p>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <a href="/resume.pdf" target="_blank" className="btn-primary" style={{ textDecoration: 'none' }}>
                  Download Resume <ArrowDownIcon />
                </a>
                <a href="https://www.linkedin.com/in/kibre-moges" target="_blank" rel="noreferrer" className="btn-secondary" style={{ textDecoration: 'none' }}>
                  <CustomLinkedinIcon /> LinkedIn
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" style={{ padding: '5rem 0' }} className="animate-fade-in delay-1">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', color: 'var(--text-primary)' }}>Featured Work</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem' }}>
            
            {/* Project 1: ShipWise */}
            <div className="glass-card" style={{ padding: '2.5rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <span className="tech-badge">MERN Stack</span>
                <span className="tech-badge">JWT Auth</span>
                <span className="tech-badge">Vercel/Render</span>
              </div>
              <h3 style={{ fontSize: '2rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>ShipWise Logistics</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '800px' }}>
                A comprehensive, tri-role logistics management platform. Features include a dispatcher command center, live courier tracking, and customer package monitoring. Secured with JWTs and bypasses modern cross-domain ITP restrictions using hybrid LocalStorage auth.
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <a href="https://shipwise-zeta.vercel.app" target="_blank" rel="noreferrer" className="btn-primary" style={{ textDecoration: 'none', padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}>
                  <ExternalLink size={16} /> Live Demo
                </a>
              </div>
            </div>

            {/* Project 2: Startup Platform */}
            <div className="glass-card" style={{ padding: '2.5rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <span className="tech-badge">React</span>
                <span className="tech-badge">Node.js</span>
                <span className="tech-badge">Tailwind CSS</span>
              </div>
              <h3 style={{ fontSize: '2rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>Startup Investment & IP Platform</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '800px' }}>
                An end-to-end investment portal connecting startup founders with investors to facilitate funding rounds and manage intellectual property assets securely.
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <a href="https://equity-platform.vercel.app/" target="_blank" rel="noreferrer" className="btn-primary" style={{ textDecoration: 'none', padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}>
                  <ExternalLink size={16} /> Live Demo
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* Experience & Education Section */}
        <section id="experience" style={{ padding: '5rem 0' }} className="animate-fade-in delay-2">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', color: 'var(--text-primary)' }}>Experience & Education</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
            
            <div className="glass-card">
              <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>IT Intern</h3>
              <div style={{ color: 'var(--accent-color)', fontWeight: '600', marginBottom: '1rem' }}>Tsedey Bank S.C. | June 2025 - Aug 2025</div>
              <ul style={{ color: 'var(--text-secondary)', marginLeft: '1.5rem', lineHeight: '1.8' }}>
                <li>Monitored security events using SIEM tools in a SOC environment.</li>
                <li>Managed user accounts and permissions using Active Directory.</li>
                <li>Supported database backup, recovery, and ETL processes using SQL Server and SSIS.</li>
                <li>Generated business intelligence reports using Seal Report BI.</li>
                <li>Performed network configuration and troubleshooting using Packet Tracer.</li>
              </ul>
            </div>

            <div className="glass-card">
              <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>B.S. in Computer Science</h3>
              <div style={{ color: 'var(--accent-color)', fontWeight: '600', marginBottom: '1rem' }}>St. Mary's University | Feb 2026</div>
              <p style={{ color: 'var(--text-secondary)' }}>
                <strong>Key Coursework:</strong> Modern Web Development, Files and Databases, Mobile Operating Systems, Computer Organization, Data Structures, Algorithms & Analysis.
              </p>
            </div>

          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" style={{ padding: '5rem 0' }} className="animate-fade-in delay-2">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', color: 'var(--text-primary)' }}>Technical Arsenal</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }} className="skills-grid">
            
            <div className="glass-card">
              <Layout size={32} color="#10B981" style={{ marginBottom: '1.5rem' }} />
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>Frontend Development</h3>
              <p style={{ color: 'var(--text-secondary)' }}>React.js, HTML5, CSS3, Responsive Design.</p>
            </div>

            <div className="glass-card">
              <Database size={32} color="#3B82F6" style={{ marginBottom: '1.5rem' }} />
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>Backend & Languages</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Node.js, Express.js, PHP, Java, C++, Python, MongoDB, SQL Server.</p>
            </div>

            <div className="glass-card">
              <Code2 size={32} color="#F97316" style={{ marginBottom: '1.5rem' }} />
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>Tools & Architecture</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Git, GitHub, Postman, Active Directory, SIEM (SOC), Packet Tracer.</p>
            </div>

          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" style={{ padding: '5rem 0 8rem 0', textAlign: 'center' }} className="animate-fade-in delay-3">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Let's Build Something.</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          <a href="mailto:kibremoges08@gmail.com" className="btn-primary" style={{ textDecoration: 'none', padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
            <Mail size={20} /> Get In Touch
          </a>
        </section>
      </main>
      
      <footer style={{ borderTop: '1px solid var(--card-border)', padding: '2rem 0', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
        <p>&copy; 2026 Kibre Moges Liqu. Built with React & Vite.</p>
      </footer>
    </>
  );
}

// Custom simple icon component since we didn't import ArrowDown
const ArrowDownIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 5v14M19 12l-7 7-7-7"/>
  </svg>
);

const CustomGithubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
);

const CustomLinkedinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>
  </svg>
);

export default App;
