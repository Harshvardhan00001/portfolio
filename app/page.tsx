'use client';

import React, { useState } from 'react';

export default function HarshvardhanPortfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    setTimeout(() => {
      setFormStatus('sent');
      setFormData({ name: '', email: '', message: '' });
    }, 800);
  };

  return (
    <div className="portfolio-wrapper">
      {/* ============================================================
          TOP STICKY NAVIGATION
          ============================================================ */}
      <header className="site-header">
        <nav className="container-hand nav-bar" aria-label="Primary Navigation">
          <a href="#top" className="nav-logo" aria-label="Harshvardhan — home">
            <span>harshvardhan</span>
            <span className="nav-logo-dot"></span>
          </a>

          {/* Desktop Navigation Links */}
          <ul className="nav-desktop-links">
            <li>
              <a href="#work" className="nav-link">Work</a>
            </li>
            <li>
              <a href="#services" className="nav-link">What I Do</a>
            </li>
            <li>
              <a href="#about" className="nav-link">About</a>
            </li>
            <li>
              <a href="#experience" className="nav-link">Experience</a>
            </li>
            <li>
              <a href="#blog" className="nav-link">Notes</a>
            </li>
            <li>
              <a href="#contact" className="nav-link">Contact</a>
            </li>
          </ul>

          {/* Resume CTA */}
          <a
            href="#contact"
            className="btn-hand btn-hand-sm btn-hand-secondary nav-resume-btn"
          >
            resume ↗
          </a>

          {/* Mobile Menu Toggle Button */}
          <button
            id="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="nav-mobile-toggle hand-border-sm hard-shadow-sm wobbly"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </nav>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="nav-mobile-drawer">
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              <li className="nav-mobile-item">
                <a href="#work" onClick={() => setMobileMenuOpen(false)} className="nav-mobile-link">
                  Work
                </a>
              </li>
              <li className="nav-mobile-item">
                <a href="#services" onClick={() => setMobileMenuOpen(false)} className="nav-mobile-link">
                  What I Do
                </a>
              </li>
              <li className="nav-mobile-item">
                <a href="#about" onClick={() => setMobileMenuOpen(false)} className="nav-mobile-link">
                  About
                </a>
              </li>
              <li className="nav-mobile-item">
                <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="nav-mobile-link">
                  Experience
                </a>
              </li>
              <li className="nav-mobile-item">
                <a href="#blog" onClick={() => setMobileMenuOpen(false)} className="nav-mobile-link">
                  Notes
                </a>
              </li>
              <li className="nav-mobile-item">
                <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="nav-mobile-link">
                  Contact
                </a>
              </li>
              <li className="nav-mobile-item" style={{ backgroundColor: 'var(--color-postit)' }}>
                <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="nav-mobile-link">
                  resume ↗
                </a>
              </li>
            </ul>
          </div>
        )}
      </header>

      {/* ============================================================
          MAIN CONTENT
          ============================================================ */}
      <main>
        {/* ============================================================
            1. HERO SECTION (#top)
            ============================================================ */}
        <section id="top" className="container-hand hero-section">
          <div className="hero-grid">
            {/* Left Content */}
            <div className="hero-content">
              <p className="hero-greeting">
                <span className="hero-pulse-dot pulse-anim"></span>
                hi, i'm
              </p>

              <h1 className="hero-title">
                <span style={{ whiteSpace: 'nowrap', display: 'inline-block' }}>
                  Harshvardhan
                  <span className="hero-title-bang wobble-anim" aria-hidden="true">
                    !
                  </span>
                </span>
              </h1>

              <p className="hero-tagline">
                a full-stack dev who{' '}
                <span className="hero-word-wrap">
                  ships
                  <svg className="hero-word-svg" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M2 5 Q 25 1 50 5 T 98 5" stroke="var(--color-accent)" strokeWidth="2.5" strokeLinecap="round" fill="none"></path>
                  </svg>
                </span>{' '}
                web apps, builds real-time AI tools that actually work, and{' '}
                <span className="hero-blue-text">locks down the vulnerabilities</span>.
              </p>

              <p className="hero-bio">
                Most days I'm developing full-stack React &amp; TypeScript applications, optimizing REST APIs, or architecting bi-directional sync with Socket.io. Other days I dive into application security, finding and fixing SQLi/XSS vulnerabilities with Burp Suite. I care about <em>speed</em>, <em>clean code</em>, and software that stays secure under load.
              </p>

              <div className="hero-ctas">
                <a href="#work" className="btn-hand btn-hand-primary">
                  see my work
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 5l7 7-7 7"></path>
                  </svg>
                </a>
                <a href="#contact" className="btn-hand btn-hand-secondary">
                  say hi
                </a>
              </div>

              <div className="hero-scroll-cue">
                <span>↓ scroll</span>
                <svg width="60" height="40" viewBox="0 0 60 40" fill="none" className="nudge-anim" aria-hidden="true">
                  <path d="M5 5 Q 30 5 35 30 M 35 30 L 28 25 M 35 30 L 28 35" stroke="var(--color-fg)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none"></path>
                </svg>
              </div>
            </div>

            {/* Right Polaroid Photo Frame */}
            <div className="hero-portrait-col">
              <div className="hero-avatar-card">
                <div className="hero-avatar-backing hand-border-lg hard-shadow-lg wobbly-3"></div>

                <div className="hero-avatar-inner hand-border-sm hard-shadow-sm wobbly">
                  {/* Hand-Drawn Developer Avatar SVG Doodle */}
                  <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%' }} fill="none" stroke="var(--color-fg)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="100" cy="80" r="34"></circle>
                    <rect x="76" y="70" width="18" height="14" rx="3" strokeWidth="2.5"></rect>
                    <rect x="106" y="70" width="18" height="14" rx="3" strokeWidth="2.5"></rect>
                    <line x1="94" y1="77" x2="106" y2="77" strokeWidth="2.5"></line>
                    <path d="M86 94 Q 100 102 114 94"></path>
                    <path d="M50 170 Q 100 115 150 170"></path>
                    <line x1="90" y1="130" x2="88" y2="155" stroke="var(--color-accent)" strokeWidth="2.5"></line>
                    <line x1="110" y1="130" x2="112" y2="155" stroke="var(--color-accent)" strokeWidth="2.5"></line>
                    <path d="M36 50 L 52 50 M 44 42 L 44 58" stroke="var(--color-accent)" strokeWidth="2.5"></path>
                    <path d="M148 42 L 164 42 M 156 34 L 156 50" stroke="var(--color-blue)" strokeWidth="2.5"></path>
                  </svg>
                </div>

                <div className="hero-avatar-tape"></div>
                <div className="hero-avatar-pin"></div>
              </div>

              <p className="hero-avatar-caption">
                <span style={{ color: 'var(--color-accent)', fontWeight: 700 }}>^</span> that's me, allegedly
              </p>
            </div>
          </div>
        </section>

        {/* ============================================================
            2. SELECTED WORK SECTION (#work)
            ============================================================ */}
        <section id="work" className="container-hand section-spacing">
          <div className="work-header-row">
            <div>
              <h2 className="section-title">Selected Work</h2>
              <svg className="section-underline" width="180" height="14" viewBox="0 0 180 14" fill="none" aria-hidden="true">
                <path d="M2 9 Q 22 1 42 7 T 82 7 T 122 7 T 178 7" stroke="var(--color-accent)" strokeWidth="3" strokeLinecap="round" fill="none"></path>
              </svg>
              <p className="section-subtitle">
                A few software projects and security systems I've built that I'm proud of.
              </p>
            </div>
            <a
              href="#contact"
              className="btn-hand btn-hand-sm btn-hand-secondary"
            >
              all projects ↗
            </a>
          </div>

          <div className="work-grid">
            {/* Project 1: AttendEase */}
            <article style={{ transform: 'rotate(-1deg)' }}>
              <div className="project-card hand-border-lg hard-shadow-lg wobbly">
                <div className="pin-tack"></div>
                <div>
                  <div className="project-top">
                    <h3 className="project-name">AttendEase</h3>
                    <span className="project-year">2026</span>
                  </div>
                  <p className="project-desc">
                    Real-time biometric attendance and smart campus tracking. Built with Face-api.js neural facial recognition, Socket.io bi-directional sync, router IP geofencing, and Google Gemini API anomaly analysis.
                  </p>
                </div>
                <div>
                  <div className="tag-cloud">
                    <span className="tag-pill tag-pill-yellow">React</span>
                    <span className="tag-pill tag-pill-muted">Socket.io</span>
                    <span className="tag-pill tag-pill-muted">Face-api.js</span>
                    <span className="tag-pill tag-pill-muted">Gemini API</span>
                  </div>
                  <a href="#contact" className="project-link">
                    view case study →
                  </a>
                </div>
              </div>
            </article>

            {/* Project 2: SecureSphere */}
            <article style={{ transform: 'rotate(1.5deg)' }}>
              <div className="project-card hand-border-lg hard-shadow-lg wobbly-2">
                <div className="pin-tack"></div>
                <div>
                  <div className="project-top">
                    <h3 className="project-name">SecureSphere AppSec</h3>
                    <span className="project-year">2026</span>
                  </div>
                  <p className="project-desc">
                    Vulnerability assessment and automated penetration testing lab. Hands-on verification against OWASP Top 10 flaws, DVWA exploit chains, SQLi/XSS payload sanitization, and Burp Suite traffic proxying.
                  </p>
                </div>
                <div>
                  <div className="tag-cloud">
                    <span className="tag-pill tag-pill-yellow">Cybersecurity</span>
                    <span className="tag-pill tag-pill-muted">Burp Suite</span>
                    <span className="tag-pill tag-pill-muted">OWASP</span>
                    <span className="tag-pill tag-pill-muted">Python</span>
                  </div>
                  <a href="#contact" className="project-link">
                    inspect security lab →
                  </a>
                </div>
              </div>
            </article>

            {/* Project 3: Sentinel Test Suite */}
            <article style={{ transform: 'rotate(-1.2deg)' }}>
              <div className="project-card hand-border-lg hard-shadow-lg wobbly-3">
                <div className="pin-tack"></div>
                <div>
                  <div className="project-top">
                    <h3 className="project-name">Sentinel Test Suite</h3>
                    <span className="project-year">2026</span>
                  </div>
                  <p className="project-desc">
                    End-to-end regression testing and functional test harness designed at NexusCzar. Validates high-throughput REST APIs, catches race conditions, and prevents production regressions in deployment pipelines.
                  </p>
                </div>
                <div>
                  <div className="tag-cloud">
                    <span className="tag-pill tag-pill-yellow">TypeScript</span>
                    <span className="tag-pill tag-pill-muted">Node.js</span>
                    <span className="tag-pill tag-pill-muted">Sentinel</span>
                    <span className="tag-pill tag-pill-muted">CI/CD</span>
                  </div>
                  <a href="#contact" className="project-link">
                    view test architecture →
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* ============================================================
            3. WHAT I DO / SERVICES SECTION (#services)
            ============================================================ */}
        <section id="services" className="container-hand section-spacing">
          <div className="section-header">
            <h2 className="section-title">What I Do</h2>
            <svg className="section-underline" width="180" height="14" viewBox="0 0 180 14" fill="none" aria-hidden="true">
              <path d="M2 9 Q 22 1 42 7 T 82 7 T 122 7 T 178 7" stroke="var(--color-accent)" strokeWidth="3" strokeLinecap="round" fill="none"></path>
            </svg>
            <p className="section-subtitle">
              A few ways I can help — pick whichever sounds like your problem.
            </p>
          </div>

          <div className="services-grid">
            {/* Service 1 */}
            <article style={{ transform: 'rotate(-2deg)' }}>
              <div className="service-card hand-border-lg hard-shadow-lg wobbly-3">
                <div className="tape-strip"></div>
                <div className="service-icon-box">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                    <line x1="8" y1="21" x2="16" y2="21"></line>
                    <line x1="12" y1="17" x2="12" y2="21"></line>
                  </svg>
                </div>
                <h3 className="service-title">Full-stack web apps</h3>
                <p className="service-desc">
                  End-to-end web products, from responsive React &amp; TypeScript frontends to robust Node.js backend databases. Clean code, reactive user interfaces, and dependable architecture.
                </p>
              </div>
            </article>

            {/* Service 2 */}
            <article style={{ transform: 'rotate(1.5deg)' }}>
              <div className="service-card hand-border-lg hard-shadow-lg wobbly">
                <div className="tape-strip"></div>
                <div className="service-icon-box">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  </svg>
                </div>
                <h3 className="service-title">AppSec &amp; Pen-Testing</h3>
                <p className="service-desc">
                  DVWA exploitation, Burp Suite HTTP/HTTPS packet manipulation, SQL Injection, and XSS assessments. Finding and remediating security holes before bad actors do.
                </p>
              </div>
            </article>

            {/* Service 3 */}
            <article style={{ transform: 'rotate(-1deg)' }}>
              <div className="service-card hand-border-lg hard-shadow-lg wobbly-2">
                <div className="tape-strip"></div>
                <div className="service-icon-box">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                  </svg>
                </div>
                <h3 className="service-title">Real-Time &amp; AI Systems</h3>
                <p className="service-desc">
                  Socket.io bi-directional streaming, Face-api.js biometric auth, and Google Gemini API integration. Production-ready real-time systems that stay fast and responsive.
                </p>
              </div>
            </article>

            {/* Service 4 */}
            <article style={{ transform: 'rotate(2deg)' }}>
              <div className="service-card hand-border-lg hard-shadow-lg wobbly-3">
                <div className="tape-strip"></div>
                <div className="service-icon-box">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                    <line x1="12" y1="17" x2="12.01" y2="17"></line>
                  </svg>
                </div>
                <h3 className="service-title">Code Review &amp; Auditing</h3>
                <p className="service-desc">
                  Architecture audits, security threat modeling, or pair sessions when your codebase is stuck. A focused code walkthrough beats a week of guesswork.
                </p>
              </div>
            </article>

            {/* Service 5 */}
            <article style={{ transform: 'rotate(-1.5deg)' }}>
              <div className="service-card hand-border-lg hard-shadow-lg wobbly">
                <div className="tape-strip"></div>
                <div className="service-icon-box">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="3"></circle>
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                  </svg>
                </div>
                <h3 className="service-title">API Design &amp; Testing</h3>
                <p className="service-desc">
                  Type-safe REST API endpoints, automated regression test harnesses on Sentinel, database query indexing, and latency reduction.
                </p>
              </div>
            </article>

            {/* Service 6 */}
            <article style={{ transform: 'rotate(1deg)' }}>
              <div className="service-card hand-border-lg hard-shadow-lg wobbly-2">
                <div className="tape-strip"></div>
                <div className="service-icon-box">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                  </svg>
                </div>
                <h3 className="service-title">Speed &amp; Performance</h3>
                <p className="service-desc">
                  Tracking down bottlenecks, eliminating unwanted re-renders in React, cutting JavaScript payload weights, and profiling until the metrics improve.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* ============================================================
            4. ABOUT SECTION (#about)
            ============================================================ */}
        <section id="about" className="container-hand section-spacing">
          <div className="section-header">
            <h2 className="section-title">About</h2>
            <svg className="section-underline" width="180" height="14" viewBox="0 0 180 14" fill="none" aria-hidden="true">
              <path d="M2 9 Q 22 1 42 7 T 82 7 T 122 7 T 178 7" stroke="var(--color-accent)" strokeWidth="3" strokeLinecap="round" fill="none"></path>
            </svg>
          </div>

          <div className="about-grid">
            {/* Story Card */}
            <div className="about-bio-card hand-border-lg hard-shadow-lg wobbly-2">
              <p className="about-text">
                <span className="about-dropcap">H</span>
                ey! I'm Harshvardhan Singh Negi — a full-stack software engineer and cybersecurity enthusiast pursuing B.Tech in Computer Science &amp; Engineering at Lloyd Institute of Engineering &amp; Technology.
              </p>
              <p className="about-text">
                I like building systems end-to-end: architecting intuitive frontend interfaces with React, wiring up real-time WebSockets with Socket.io, and securing backends against real-world attack vectors using Burp Suite and OWASP guidelines.
              </p>
              <p className="about-text" style={{ marginBottom: 0 }}>
                Currently, I'm working as a Software Developer Intern at <strong>NexusCzar</strong>, where I develop full-stack features and conduct comprehensive functional testing with Sentinel. Previously, I gained hands-on experience in vulnerability assessment during my Cybersecurity Internship at <strong>IBM-PBEL</strong>.
              </p>
            </div>

            {/* Skills Card */}
            <div className="about-skills-card hand-border-lg hard-shadow-lg wobbly">
              <div className="pin-tack"></div>
              <h3 className="skills-section-title">Things I work with</h3>

              <div className="skills-group">
                <h4 className="skills-group-title" style={{ color: 'var(--color-accent)' }}>Frontend &amp; Languages</h4>
                <div className="tag-cloud">
                  {['TypeScript', 'JavaScript', 'React', 'Next.js', 'HTML5/CSS3', 'Tailwind'].map((tech) => (
                    <span key={tech} className="tag-pill tag-pill-muted">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="skills-group">
                <h4 className="skills-group-title" style={{ color: 'var(--color-blue)' }}>Backend &amp; Real-Time</h4>
                <div className="tag-cloud">
                  {['Node.js', 'Express', 'Socket.io', 'RESTful APIs', 'Python'].map((tech) => (
                    <span key={tech} className="tag-pill tag-pill-muted">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="skills-group">
                <h4 className="skills-group-title" style={{ color: 'var(--color-accent-ink)' }}>Security &amp; Testing</h4>
                <div className="tag-cloud">
                  {['Burp Suite', 'OWASP Top 10', 'DVWA', 'Sentinel Test Harness', 'SQLi / XSS'].map((tech) => (
                    <span key={tech} className="tag-pill tag-pill-yellow">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="skills-group" style={{ marginBottom: 0 }}>
                <h4 className="skills-group-title" style={{ opacity: 0.8 }}>AI &amp; Developer Tools</h4>
                <div className="tag-cloud" style={{ marginBottom: 0 }}>
                  {['Google Gemini API', 'Face-api.js', 'Git', 'Linux / Bash', 'Postman'].map((tech) => (
                    <span key={tech} className="tag-pill tag-pill-muted">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            5. WHERE I'VE WORKED / EXPERIENCE SECTION (#experience)
            ============================================================ */}
        <section id="experience" className="container-hand section-spacing experience-container">
          <div className="section-header">
            <h2 className="section-title">Where I've worked</h2>
            <svg className="section-underline" width="180" height="14" viewBox="0 0 180 14" fill="none" aria-hidden="true">
              <path d="M2 9 Q 22 1 42 7 T 82 7 T 122 7 T 178 7" stroke="var(--color-accent)" strokeWidth="3" strokeLinecap="round" fill="none"></path>
            </svg>
            <p className="section-subtitle">
              The teams, the roles, and what I actually shipped.
            </p>
          </div>

          <ol className="timeline-list">
            {/* Experience 1: NexusCzar */}
            <li className="timeline-item">
              <div className="timeline-date-col">
                <div className="timeline-date">2026 – Present</div>
                <div className="timeline-tag" style={{ color: 'var(--color-accent)', fontWeight: 700 }}>Current Role</div>
              </div>

              <div className="timeline-content-col">
                <div className="timeline-badge">NC</div>
                <div className="timeline-line"></div>

                <div className="timeline-card hand-border-lg hard-shadow-lg wobbly">
                  <h3>
                    NexusCzar <span style={{ opacity: 0.6, fontSize: '1.15rem', fontWeight: 400 }}>· Software Developer Intern</span>
                  </h3>
                  <div className="timeline-subrole">Full-Stack Development &amp; Test Automation</div>
                  <ul className="timeline-bullets">
                    <li>Developed full-stack features with React, TypeScript, and Node.js REST APIs.</li>
                    <li>Conducted functional and regression testing on the Sentinel test harness, catching API edge cases.</li>
                    <li>Optimized responsive UI components, improving page load speeds and user interaction latency.</li>
                  </ul>
                </div>
              </div>
            </li>

            {/* Experience 2: IBM-PBEL */}
            <li className="timeline-item">
              <div className="timeline-date-col">
                <div className="timeline-date">2025</div>
                <div className="timeline-tag">Completed</div>
              </div>

              <div className="timeline-content-col">
                <div className="timeline-badge">IBM</div>
                <div className="timeline-line"></div>

                <div className="timeline-card hand-border-lg hard-shadow-lg wobbly-2">
                  <h3>
                    IBM-PBEL <span style={{ opacity: 0.6, fontSize: '1.15rem', fontWeight: 400 }}>· Cybersecurity Intern</span>
                  </h3>
                  <div className="timeline-subrole">Application Security &amp; Vulnerability Assessment</div>
                  <ul className="timeline-bullets">
                    <li>Hands-on vulnerability testing inside Damn Vulnerable Web Application (DVWA).</li>
                    <li>Assessed SQL Injection (SQLi) &amp; Cross-Site Scripting (XSS) attack vectors and implemented sanitization defenses.</li>
                    <li>Intercepted and analyzed HTTP/HTTPS request headers and parameters using Burp Suite proxy.</li>
                  </ul>
                </div>
              </div>
            </li>

            {/* Experience 3: LIET */}
            <li className="timeline-item">
              <div className="timeline-date-col">
                <div className="timeline-date">2023 – 2027</div>
                <div className="timeline-tag">B.Tech CSE</div>
              </div>

              <div className="timeline-content-col">
                <div className="timeline-badge">LI</div>

                <div className="timeline-card hand-border-lg hard-shadow-lg wobbly-3">
                  <h3>
                    Lloyd Institute of Eng. &amp; Technology <span style={{ opacity: 0.6, fontSize: '1.15rem', fontWeight: 400 }}>· Student Lead</span>
                  </h3>
                  <div className="timeline-subrole">Computer Science &amp; Engineering</div>
                  <ul className="timeline-bullets">
                    <li>Project Lead on AttendEase, architecting real-time biometric and geofenced attendance systems.</li>
                    <li>Active participant in coding hackathons and technical community mentorship.</li>
                  </ul>
                </div>
              </div>
            </li>
          </ol>
        </section>

        {/* ============================================================
            6. RECENT NOTES / BLOG SECTION (#blog)
            ============================================================ */}
        <section id="blog" className="container-hand section-spacing">
          <div className="section-header">
            <h2 className="section-title">Recent Notes</h2>
            <svg className="section-underline" width="180" height="14" viewBox="0 0 180 14" fill="none" aria-hidden="true">
              <path d="M2 9 Q 22 1 42 7 T 82 7 T 122 7 T 178 7" stroke="var(--color-accent)" strokeWidth="3" strokeLinecap="round" fill="none"></path>
            </svg>
            <p className="section-subtitle">
              Write-ups, security deep-dives, and occasional debugging stories.
            </p>
          </div>

          <div className="blog-grid">
            {/* Note 1 */}
            <article style={{ transform: 'rotate(-1deg)' }}>
              <a href="#contact" style={{ display: 'block', textDecoration: 'none', height: '100%' }}>
                <div className="note-card hand-border-lg hard-shadow-lg wobbly">
                  <div>
                    <p className="note-date">Nov 2026</p>
                    <h3 className="note-title">
                      Demystifying SQL Injection: From DVWA Lab to Production Defense
                    </h3>
                    <p className="note-excerpt">
                      Why parameterized queries are not always enough if your ORM is configured loosely. Notes from attacking DVWA and hardening Node.js endpoints.
                    </p>
                  </div>
                  <span className="note-link">read note →</span>
                </div>
              </a>
            </article>

            {/* Note 2 */}
            <article style={{ transform: 'rotate(1.2deg)' }}>
              <a href="#contact" style={{ display: 'block', textDecoration: 'none', height: '100%' }}>
                <div className="note-card hand-border-lg hard-shadow-lg wobbly-2">
                  <div>
                    <p className="note-date">Oct 2026</p>
                    <h3 className="note-title">
                      Architecting Real-Time Biometrics with Socket.io &amp; Face-api.js
                    </h3>
                    <p className="note-excerpt">
                      Running neural facial descriptor comparisons in the browser without turning the user's laptop fan into a jet engine.
                    </p>
                  </div>
                  <span className="note-link" style={{ color: 'var(--color-blue)' }}>read note →</span>
                </div>
              </a>
            </article>

            {/* Note 3 */}
            <article style={{ transform: 'rotate(-1.5deg)' }}>
              <a href="#contact" style={{ display: 'block', textDecoration: 'none', height: '100%' }}>
                <div className="note-card hand-border-lg hard-shadow-lg wobbly-3">
                  <div>
                    <p className="note-date">Sep 2026</p>
                    <h3 className="note-title">
                      Why Most REST APIs Fail Under Load (And How We Tested Ours on Sentinel)
                    </h3>
                    <p className="note-excerpt">
                      A story of connection pooling, unindexed foreign keys, and how automated functional regression testing saved our deployment.
                    </p>
                  </div>
                  <span className="note-link">read note →</span>
                </div>
              </a>
            </article>
          </div>
        </section>

        {/* ============================================================
            7. CONTACT SECTION (#contact)
            ============================================================ */}
        <section id="contact" className="container-hand section-spacing">
          <div className="section-header">
            <h2 className="section-title">Say Hello</h2>
            <svg className="section-underline" width="180" height="14" viewBox="0 0 180 14" fill="none" aria-hidden="true">
              <path d="M2 9 Q 22 1 42 7 T 82 7 T 122 7 T 178 7" stroke="var(--color-accent)" strokeWidth="3" strokeLinecap="round" fill="none"></path>
            </svg>
            <p className="section-subtitle">
              I'm always up for a chat about code, security, full-stack opportunities, or weird side projects. Drop a line:
            </p>
          </div>

          <div className="contact-grid">
            {/* Form Card */}
            <div className="contact-form-card hand-border-lg hard-shadow-lg wobbly-2">
              <form onSubmit={handleFormSubmit}>
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    Your name <span style={{ color: 'var(--color-accent)' }}>*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="what should I call you?"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Email <span style={{ color: 'var(--color-accent)' }}>*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@domain.com"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    What's on your mind? <span style={{ color: 'var(--color-accent)' }}>*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your project, team, or opportunity..."
                    className="form-textarea"
                  ></textarea>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                  <button
                    type="submit"
                    disabled={formStatus === 'sending'}
                    className="btn-hand btn-hand-primary"
                    style={{ opacity: formStatus === 'sending' ? 0.6 : 1 }}
                  >
                    {formStatus === 'sending' ? 'sending...' : 'send it →'}
                  </button>

                  {formStatus === 'sent' && (
                    <span style={{ fontFamily: 'var(--font-hand)', fontSize: '1.2rem', color: 'var(--color-accent)', fontWeight: 700 }}>
                      ✓ Message received! I'll get back to you soon.
                    </span>
                  )}
                </div>
              </form>
            </div>

            {/* Social Links Card */}
            <div className="contact-social-card hand-border-lg hard-shadow-lg wobbly" style={{ transform: 'rotate(1deg)' }}>
              <div className="pin-tack"></div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-hand)', fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>
                  find me elsewhere
                </h3>
                <ul className="social-links-list">
                  <li className="social-link-item">
                    <a
                      href="https://github.com/UxHarshit"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                    >
                      <span>→</span> <span>github</span> <span style={{ opacity: 0.6, fontSize: '1rem', fontWeight: 400 }}>(@UxHarshit)</span>
                    </a>
                  </li>
                  <li className="social-link-item">
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                    >
                      <span>→</span> <span>linkedin</span>
                    </a>
                  </li>
                  <li className="social-link-item">
                    <a
                      href="mailto:harshvardhan@example.com"
                      className="social-link"
                    >
                      <span>→</span> <span>direct email</span>
                    </a>
                  </li>
                  <li className="social-link-item">
                    <a
                      href="#contact"
                      className="social-link"
                    >
                      <span>→</span> <span>resume (pdf)</span>
                    </a>
                  </li>
                </ul>
              </div>

              <p className="contact-ps">
                <em>p.s. I read every message. even the long ones. especially the weird ones.</em>
              </p>
            </div>
          </div>
        </section>

        {/* ============================================================
            8. COMMON QUESTIONS / FAQ SECTION (#faq)
            ============================================================ */}
        <section id="faq" className="container-hand section-spacing faq-wrapper">
          <div className="section-header" style={{ textAlign: 'center' }}>
            <h2 className="section-title">Common questions</h2>
            <br />
            <svg className="section-underline" style={{ margin: '0.25rem auto 0 auto' }} width="180" height="14" viewBox="0 0 180 14" fill="none" aria-hidden="true">
              <path d="M2 9 Q 22 1 42 7 T 82 7 T 122 7 T 178 7" stroke="var(--color-accent)" strokeWidth="3" strokeLinecap="round" fill="none"></path>
            </svg>
            <p className="section-subtitle" style={{ margin: '0.75rem auto 0 auto' }}>
              Tap a question to expand the answer.
            </p>
          </div>

          <div className="faq-card">
            {/* FAQ 1 */}
            <details className="faq-item" open>
              <summary className="faq-summary">
                <h3 className="faq-question">Who is Harshvardhan Singh Negi?</h3>
                <span className="faq-plus-badge">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="9" y1="3" x2="9" y2="15"></line>
                    <line x1="3" y1="9" x2="15" y2="9"></line>
                  </svg>
                </span>
              </summary>
              <p className="faq-answer">
                I'm a full-stack software developer and cybersecurity analyst based in Greater Noida / Delhi NCR. Currently studying B.Tech CSE at Lloyd Institute of Engineering &amp; Technology while building full-stack products at NexusCzar. I care about writing performant, maintainable software and making sure security is baked in from day zero.
              </p>
            </details>

            {/* FAQ 2 */}
            <details className="faq-item">
              <summary className="faq-summary">
                <h3 className="faq-question">What kind of roles and projects are you open to?</h3>
                <span className="faq-plus-badge">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="9" y1="3" x2="9" y2="15"></line>
                    <line x1="3" y1="9" x2="15" y2="9"></line>
                  </svg>
                </span>
              </summary>
              <p className="faq-answer">
                I'm actively interested in Full-Stack Developer roles (React, TypeScript, Node.js), AppSec / Cybersecurity Analyst roles, and Real-Time Systems engineering. Whether it's building customer-facing applications or securing high-throughput APIs, I'm ready to ship meaningful code.
              </p>
            </details>

            {/* FAQ 3 */}
            <details className="faq-item">
              <summary className="faq-summary">
                <h3 className="faq-question">What did you learn from your IBM-PBEL cybersecurity work?</h3>
                <span className="faq-plus-badge">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="9" y1="3" x2="9" y2="15"></line>
                    <line x1="3" y1="9" x2="15" y2="9"></line>
                  </svg>
                </span>
              </summary>
              <p className="faq-answer">
                A lot of developers treat security as a checklist at the very end. Working with DVWA and Burp Suite taught me that finding SQL injection and XSS vulnerabilities in real environments is often surprisingly simple if input validation and context-aware escaping are missing. That experience fundamentally changed how I write every single backend query and frontend form.
              </p>
            </details>

            {/* FAQ 4 */}
            <details className="faq-item">
              <summary className="faq-summary">
                <h3 className="faq-question">How can I contact Harshvardhan?</h3>
                <span className="faq-plus-badge">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="9" y1="3" x2="9" y2="15"></line>
                    <line x1="3" y1="9" x2="15" y2="9"></line>
                  </svg>
                </span>
              </summary>
              <p className="faq-answer">
                Best way: fill out the form right on this page — it notifies me directly and I respond within 24 to 48 hours. You can also reach out via LinkedIn or GitHub. I read everything.
              </p>
            </details>
          </div>
        </section>

        {/* ============================================================
            9. "SAY HELLO" CALLOUT BANNER (#say-hello)
            ============================================================ */}
        <section id="say-hello" className="container-hand" style={{ paddingBottom: '4rem' }}>
          <div className="banner-card hand-border-lg hard-shadow-lg wobbly-2">
            <div className="tape-strip" style={{ transform: 'translateX(-50%) rotate(-3deg)' }}></div>

            <h2 className="banner-title">Say Hello</h2>

            <p className="banner-desc">
              Got something in mind, an interesting problem, or an engineering role that needs a hand? The form is right there. I read everything that comes through.
            </p>

            <a href="#contact" className="btn-hand btn-hand-primary">
              send a message
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7"></path>
              </svg>
            </a>
          </div>
        </section>
      </main>

      {/* ============================================================
          10. FOOTER
          ============================================================ */}
      <footer className="site-footer">
        <div className="container-hand">
          <div className="footer-row">
            <div>
              <p className="footer-tagline">
                let's make something <span style={{ color: 'var(--color-accent)' }}>cool</span> ~
              </p>
              <p className="footer-copy">
                © {new Date().getFullYear()} Harshvardhan Singh Negi. Built with craftsmanship.
              </p>
            </div>

            <ul className="footer-nav-list">
              <li>
                <a href="https://github.com/UxHarshit" target="_blank" rel="noopener noreferrer" className="footer-nav-link">
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer-nav-link">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="#contact" className="footer-nav-link">
                  Email
                </a>
              </li>
              <li>
                <a href="#top" className="footer-nav-link">
                  Back to Top ↑
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-doodle-wrap">
            <svg width="120" height="10" viewBox="0 0 120 10" fill="none" style={{ margin: '0 auto', opacity: 0.6 }} aria-hidden="true">
              <path d="M2 5 Q 15 1 30 5 T 60 5 T 90 5 T 118 5" stroke="var(--color-line)" strokeWidth="1.6" strokeLinecap="round" fill="none"></path>
            </svg>
          </div>
        </div>
      </footer>
    </div>
  );
}
