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
            href="mailto:harshvardhan2672@gmail.com"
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
                <a href="mailto:harshvardhan2672@gmail.com" onClick={() => setMobileMenuOpen(false)} className="nav-mobile-link">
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
                web apps in React &amp; Node.js, builds AI tools with Gemini API, and{' '}
                <span className="hero-blue-text">locks down web vulnerabilities</span>.
              </p>

              <p className="hero-bio">
                B.Tech CSE (Cybersecurity) student at <strong>Lloyd Institute of Engineering &amp; Technology</strong> and Software Developer Intern at <strong>NexusCzar</strong>. I build full-stack web apps in React, Node.js/Express, and MongoDB, backed by hands-on security testing in DVWA with Burp Suite. Deployed client sites on Hostinger &amp; Vercel, shipped an Android app on Google Play, and hold the <strong>Cisco Ethical Hacker</strong> certification.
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
                Key production apps, real-time architectures, and security tooling built and deployed.
              </p>
            </div>
            <a
              href="https://github.com/Harshvardhan00001"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hand btn-hand-sm btn-hand-secondary"
            >
              all on github ↗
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
                    <span className="project-year">June 2026</span>
                  </div>
                  <p className="project-desc">
                    Biometric attendance and smart campus security. Features Face-api.js neural facial login, classroom Wi-Fi router IP geofencing to prevent location spoofing, real-time Socket.io attendance dashboard sync, and college domain validation guards.
                  </p>
                </div>
                <div>
                  <div className="tag-cloud">
                    <span className="tag-pill tag-pill-yellow">TypeScript</span>
                    <span className="tag-pill tag-pill-yellow">React</span>
                    <span className="tag-pill tag-pill-muted">MongoDB</span>
                    <span className="tag-pill tag-pill-muted">Express</span>
                    <span className="tag-pill tag-pill-muted">Socket.io</span>
                    <span className="tag-pill tag-pill-muted">Face-api.js</span>
                  </div>
                  <a href="https://github.com/Harshvardhan00001" target="_blank" rel="noopener noreferrer" className="project-link">
                    view on github →
                  </a>
                </div>
              </div>
            </article>

            {/* Project 2: GenAI Resume Analyzer */}
            <article style={{ transform: 'rotate(1.5deg)' }}>
              <div className="project-card hand-border-lg hard-shadow-lg wobbly-2">
                <div className="pin-tack"></div>
                <div>
                  <div className="project-top">
                    <h3 className="project-name">GenAI Resume Analyzer</h3>
                    <span className="project-year">March 2026</span>
                  </div>
                  <p className="project-desc">
                    Integrated the Google Gemini API to semantically compare resumes against job descriptions, calculating real-time ATS compatibility scores and missing keywords. Features isolated JWT HTTP-only cookie sessions and a SWOT-style actionable resume optimization engine.
                  </p>
                </div>
                <div>
                  <div className="tag-cloud">
                    <span className="tag-pill tag-pill-yellow">React.js</span>
                    <span className="tag-pill tag-pill-yellow">Express.js</span>
                    <span className="tag-pill tag-pill-muted">MongoDB</span>
                    <span className="tag-pill tag-pill-muted">Gemini API</span>
                    <span className="tag-pill tag-pill-muted">JWT Auth</span>
                    <span className="tag-pill tag-pill-muted">Tailwind CSS</span>
                  </div>
                  <a href="https://github.com/Harshvardhan00001" target="_blank" rel="noopener noreferrer" className="project-link">
                    view on github →
                  </a>
                </div>
              </div>
            </article>

            {/* Project 3: Website Checker & Sentinel Suite */}
            <article style={{ transform: 'rotate(-1.2deg)' }}>
              <div className="project-card hand-border-lg hard-shadow-lg wobbly-3">
                <div className="pin-tack"></div>
                <div>
                  <div className="project-top">
                    <h3 className="project-name">Website Checker &amp; Sentinel</h3>
                    <span className="project-year">2026</span>
                  </div>
                  <p className="project-desc">
                    Independently built a Website Checker app that periodically monitors site availability and triggers instant automated email alerts upon downtime. Paired with functional test automation on the Sentinel platform to prevent API regressions in client production environments.
                  </p>
                </div>
                <div>
                  <div className="tag-cloud">
                    <span className="tag-pill tag-pill-yellow">Node.js</span>
                    <span className="tag-pill tag-pill-yellow">Express</span>
                    <span className="tag-pill tag-pill-muted">REST APIs</span>
                    <span className="tag-pill tag-pill-muted">Sentinel</span>
                    <span className="tag-pill tag-pill-muted">Hostinger</span>
                    <span className="tag-pill tag-pill-muted">Vercel</span>
                  </div>
                  <a href="https://github.com/Harshvardhan00001" target="_blank" rel="noopener noreferrer" className="project-link">
                    inspect architecture →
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
              Core technical capabilities honed across industry internships, client projects, and security labs.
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
                <h3 className="service-title">Full-Stack Web Apps</h3>
                <p className="service-desc">
                  Building responsive, professional client web applications with React, Node.js/Express, and MongoDB. Proven track record taking products from initial design to live production on Hostinger and Vercel.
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
                <h3 className="service-title">Web Security &amp; AppSec</h3>
                <p className="service-desc">
                  Hands-on vulnerability testing in controlled DVWA labs, SQL Injection (SQLi) &amp; Cross-Site Scripting (XSS) assessments, and HTTP/HTTPS traffic manipulation with Burp Suite. Cisco Certified Ethical Hacker.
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
                <h3 className="service-title">GenAI &amp; Smart Tools</h3>
                <p className="service-desc">
                  Integrating Google Gemini API for semantic document intelligence and ATS evaluation. Developing Brand-Wyse for automated social media content creation and post scheduling.
                </p>
              </div>
            </article>

            {/* Service 4 */}
            <article style={{ transform: 'rotate(2deg)' }}>
              <div className="service-card hand-border-lg hard-shadow-lg wobbly-3">
                <div className="tape-strip"></div>
                <div className="service-icon-box">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                    <line x1="12" y1="18" x2="12.01" y2="18"></line>
                  </svg>
                </div>
                <h3 className="service-title">Android App Development</h3>
                <p className="service-desc">
                  End-to-end mobile development with verified app publishing on the Google Play Store. Skilled in responsive mobile layouts, local storage, and reliable device performance.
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
                <h3 className="service-title">API Testing &amp; Monitoring</h3>
                <p className="service-desc">
                  Building automated uptime checkers with email alerting and executing rigorous functional testing on the Sentinel platform to diagnose bottlenecks, catch race conditions, and optimize REST APIs.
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
                <h3 className="service-title">Real-Time Dashboards</h3>
                <p className="service-desc">
                  Live bi-directional synchronization with Socket.io, biometric authentication with Face-api.js, and IP network geofencing for verified access control.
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
            <h2 className="section-title">About Me</h2>
            <svg className="section-underline" width="180" height="14" viewBox="0 0 180 14" fill="none" aria-hidden="true">
              <path d="M2 9 Q 22 1 42 7 T 82 7 T 122 7 T 178 7" stroke="var(--color-accent)" strokeWidth="3" strokeLinecap="round" fill="none"></path>
            </svg>
          </div>

          <div className="about-grid">
            {/* Story Card */}
            <div className="about-bio-card hand-border-lg hard-shadow-lg wobbly-2">
              <p className="about-text">
                <span className="about-dropcap">H</span>
                ey! I'm <strong>Harshvardhan Singh Negi</strong> — a B.Tech Computer Science &amp; Engineering (Cybersecurity) student at <strong>Lloyd Institute of Engineering &amp; Technology</strong> (2023–2027) and a Software Developer Intern.
              </p>
              <p className="about-text">
                I build full-stack web applications in <strong>React, Node.js/Express, and MongoDB</strong>, backed by hands-on web security testing (SQL injection, XSS, and Burp Suite traffic analysis). I enjoy solving real problems: from building automated website availability checkers and AI resume analyzers to architecting real-time biometric attendance systems with router IP geofencing.
              </p>
              <p className="about-text">
                At <strong>NexusCzar</strong>, I've designed and deployed responsive client websites to production on Hostinger and Vercel, shipped an Android app to the Google Play Store, and executed functional testing on the Sentinel test platform.
              </p>

              {/* Certifications Banner inside About */}
              <div style={{ marginTop: '1.75rem', paddingTop: '1.25rem', borderTop: '2px dashed var(--color-line-soft)' }}>
                <h4 style={{ fontFamily: 'var(--font-hand)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--color-accent)', marginBottom: '0.75rem' }}>
                  Industry Certifications:
                </h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '1.1rem' }}>
                  <li>🏅 <strong>Ethical Hacker</strong> — Cisco Networking Academy (April 2026)</li>
                  <li>🛡️ <strong>Cybersecurity Essentials</strong> — Cisco Networking Academy (Sept 2025)</li>
                  <li>💻 <strong>Cyber Security Virtual Internship</strong> — IBM (Sept 2025)</li>
                </ul>
              </div>
            </div>

            {/* Skills Card */}
            <div className="about-skills-card hand-border-lg hard-shadow-lg wobbly">
              <div className="pin-tack"></div>
              <h3 className="skills-section-title">Technical Skills</h3>

              <div className="skills-group">
                <h4 className="skills-group-title" style={{ color: 'var(--color-accent)' }}>Languages</h4>
                <div className="tag-cloud">
                  {['C++', 'Python', 'JavaScript', 'TypeScript', 'SQL'].map((tech) => (
                    <span key={tech} className="tag-pill tag-pill-yellow">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="skills-group">
                <h4 className="skills-group-title" style={{ color: 'var(--color-blue)' }}>Frontend &amp; Backend</h4>
                <div className="tag-cloud">
                  {['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'REST APIs', 'Microservices'].map((tech) => (
                    <span key={tech} className="tag-pill tag-pill-muted">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="skills-group">
                <h4 className="skills-group-title" style={{ color: 'var(--color-accent-ink)' }}>Cybersecurity &amp; Tools</h4>
                <div className="tag-cloud">
                  {['Burp Suite', 'DVWA', 'SQLi / XSS Mitigation', 'Threat Analysis', 'SIEM Tools', 'Wireshark'].map((tech) => (
                    <span key={tech} className="tag-pill tag-pill-yellow">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="skills-group">
                <h4 className="skills-group-title" style={{ opacity: 0.85 }}>Databases &amp; Cloud</h4>
                <div className="tag-cloud">
                  {['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'AWS', 'Docker', 'Kubernetes', 'Linux', 'Git', 'Vercel', 'Hostinger'].map((tech) => (
                    <span key={tech} className="tag-pill tag-pill-muted">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="skills-group" style={{ marginBottom: 0 }}>
                <h4 className="skills-group-title" style={{ opacity: 0.75 }}>Core Concepts</h4>
                <div className="tag-cloud" style={{ marginBottom: 0 }}>
                  {['System Design', 'Computer Networks'].map((tech) => (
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
              Industry internships, company contributions, and what I shipped.
            </p>
          </div>

          <ol className="timeline-list">
            {/* Experience 1: NexusCzar */}
            <li className="timeline-item">
              <div className="timeline-date-col">
                <div className="timeline-date">Aug 2026 – Nov 2026</div>
                <div className="timeline-tag" style={{ color: 'var(--color-accent)', fontWeight: 700 }}>Greater Noida, U.P.</div>
              </div>

              <div className="timeline-content-col">
                <div className="timeline-badge">NC</div>
                <div className="timeline-line"></div>

                <div className="timeline-card hand-border-lg hard-shadow-lg wobbly">
                  <h3>
                    NexusCzar Private Limited <span style={{ opacity: 0.65, fontSize: '1.15rem', fontWeight: 400 }}>· Software Developer Intern</span>
                  </h3>
                  <div className="timeline-subrole">Full-Stack Development, App Deployment &amp; Test Automation</div>
                  <ul className="timeline-bullets">
                    <li>Designed and developed personalized, responsive portfolio websites for clients with a focus on professional presentation and UX.</li>
                    <li>Independently built a <strong>Website Checker app</strong> that periodically monitors site availability and emails alerts when a site becomes unresponsive.</li>
                    <li>Developed <strong>Brand-Wyse</strong>, an AI-powered platform that automates social media content creation and post publishing.</li>
                    <li>Hosted and deployed client websites on <strong>Hostinger and Vercel</strong>, taking projects from local development to production.</li>
                    <li>Developed an <strong>Android app</strong> and deployed it on the Google Play Store.</li>
                    <li>Conducted functional testing of the <strong>Sentinel platform</strong> to identify bugs and improve reliability and performance.</li>
                  </ul>
                </div>
              </div>
            </li>

            {/* Experience 2: IBM-PBEL */}
            <li className="timeline-item">
              <div className="timeline-date-col">
                <div className="timeline-date">Aug 2025 – Oct 2025</div>
                <div className="timeline-tag">Virtual</div>
              </div>

              <div className="timeline-content-col">
                <div className="timeline-badge">IBM</div>
                <div className="timeline-line"></div>

                <div className="timeline-card hand-border-lg hard-shadow-lg wobbly-2">
                  <h3>
                    IBM-PBEL <span style={{ opacity: 0.65, fontSize: '1.15rem', fontWeight: 400 }}>· Cybersecurity Intern</span>
                  </h3>
                  <div className="timeline-subrole">Web Application Security &amp; Vulnerability Assessment</div>
                  <ul className="timeline-bullets">
                    <li>Conducted web application security testing in a controlled <strong>DVWA lab</strong>, identifying and analyzing common vulnerabilities.</li>
                    <li>Performed hands-on exploitation and assessment of <strong>SQL Injection (SQLi)</strong> and <strong>Cross-Site Scripting (XSS)</strong>, covering attack methods and defense mitigations.</li>
                    <li>Used <strong>Burp Suite</strong> to intercept, inspect, and manipulate HTTP/HTTPS traffic for vulnerability discovery and validation.</li>
                  </ul>
                </div>
              </div>
            </li>

            {/* Experience 3: LIET */}
            <li className="timeline-item">
              <div className="timeline-date-col">
                <div className="timeline-date">2023 – 2027</div>
                <div className="timeline-tag">Greater Noida, U.P.</div>
              </div>

              <div className="timeline-content-col">
                <div className="timeline-badge">LI</div>

                <div className="timeline-card hand-border-lg hard-shadow-lg wobbly-3">
                  <h3>
                    Lloyd Institute of Engineering &amp; Technology
                  </h3>
                  <div className="timeline-subrole">Bachelor of Technology in Computer Science and Engineering (Cybersecurity)</div>
                  <ul className="timeline-bullets">
                    <li>Core focus in System Design, Computer Networks, Operating Systems, Database Management, and Cryptography.</li>
                    <li>Project Lead on AttendEase: engineered neural face-biometric auth, Wi-Fi IP verification, and Socket.io real-time attendance tracking.</li>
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
              Field notes on web security, AI integrations, and real-time architectures.
            </p>
          </div>

          <div className="blog-grid">
            {/* Note 1 */}
            <article style={{ transform: 'rotate(-1deg)' }}>
              <a href="#contact" style={{ display: 'block', textDecoration: 'none', height: '100%' }}>
                <div className="note-card hand-border-lg hard-shadow-lg wobbly">
                  <div>
                    <p className="note-date">DVWA Security Lab</p>
                    <h3 className="note-title">
                      Exploiting &amp; Mitigating SQLi and XSS in Controlled Labs
                    </h3>
                    <p className="note-excerpt">
                      Hands-on insights from inspecting HTTP/HTTPS traffic with Burp Suite, escaping user inputs, and implementing parameterized database defenses.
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
                    <p className="note-date">Real-Time Systems</p>
                    <h3 className="note-title">
                      Architecting AttendEase: Wi-Fi Geofencing and Face-api.js Biometrics
                    </h3>
                    <p className="note-excerpt">
                      How we blocked location spoofing using router IP comparison and synchronized real-time attendance windows via Socket.io.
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
                    <p className="note-date">GenAI Engineering</p>
                    <h3 className="note-title">
                      Real-Time ATS Scoring with the Google Gemini API &amp; Express
                    </h3>
                    <p className="note-excerpt">
                      Semantic document comparison, pinpointing missing technical keywords, and generating SWOT-style career feedback with HTTP-only cookie sessions.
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
              Looking for a Software Developer or AppSec intern who ships clean, secure code? Let's connect:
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
                    placeholder="Tell me about your team, full-stack opening, or security challenge..."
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
                      href="mailto:harshvardhan2672@gmail.com"
                      className="social-link"
                    >
                      <span>→</span> <span>email</span> <span style={{ opacity: 0.65, fontSize: '0.95rem', fontWeight: 400 }}>(harshvardhan2672@gmail.com)</span>
                    </a>
                  </li>
                  <li className="social-link-item">
                    <a
                      href="https://github.com/Harshvardhan00001"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                    >
                      <span>→</span> <span>github</span> <span style={{ opacity: 0.65, fontSize: '0.95rem', fontWeight: 400 }}>(@Harshvardhan00001)</span>
                    </a>
                  </li>
                  <li className="social-link-item">
                    <a
                      href="https://linkedin.com/in/harshvardhan-singh-negi-628857280"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                    >
                      <span>→</span> <span>linkedin</span> <span style={{ opacity: 0.65, fontSize: '0.95rem', fontWeight: 400 }}>(harshvardhan-singh-negi)</span>
                    </a>
                  </li>
                  <li className="social-link-item">
                    <a
                      href="https://leetcode.com/u/Harshvardhan0001"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                    >
                      <span>→</span> <span>leetcode</span> <span style={{ opacity: 0.65, fontSize: '0.95rem', fontWeight: 400 }}>(@Harshvardhan0001)</span>
                    </a>
                  </li>
                  <li className="social-link-item">
                    <span className="social-link" style={{ cursor: 'default' }}>
                      <span>→</span> <span>phone</span> <span style={{ opacity: 0.85, fontSize: '1.05rem', fontWeight: 700 }}>+91 73106-66093</span>
                    </span>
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
                I'm a B.Tech CSE (Cybersecurity) student at Lloyd Institute of Engineering &amp; Technology (2023–2027) and a Software Developer Intern at NexusCzar. I build full-stack web applications in React, Node.js/Express, and MongoDB, backed by web security testing in Burp Suite and DVWA. I also hold the Cisco Ethical Hacker certification.
              </p>
            </details>

            {/* FAQ 2 */}
            <details className="faq-item">
              <summary className="faq-summary">
                <h3 className="faq-question">What kind of roles are you looking for?</h3>
                <span className="faq-plus-badge">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="9" y1="3" x2="9" y2="15"></line>
                    <line x1="3" y1="9" x2="15" y2="9"></line>
                  </svg>
                </span>
              </summary>
              <p className="faq-answer">
                I am actively seeking Software Developer Intern, Full-Stack Developer, and Cybersecurity / AppSec roles. I bring end-to-end delivery experience: developing intuitive React frontends, robust Node.js/Express backends, MongoDB databases, and hardening them against OWASP Top 10 vulnerabilities.
              </p>
            </details>

            {/* FAQ 3 */}
            <details className="faq-item">
              <summary className="faq-summary">
                <h3 className="faq-question">What real-world projects have you shipped?</h3>
                <span className="faq-plus-badge">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="9" y1="3" x2="9" y2="15"></line>
                    <line x1="3" y1="9" x2="15" y2="9"></line>
                  </svg>
                </span>
              </summary>
              <p className="faq-answer">
                At NexusCzar, I designed client portfolio websites deployed on Hostinger &amp; Vercel, developed an Android app shipped on the Google Play Store, independently built an automated Website Checker with email alerts, and tested Sentinel platforms. On the research side, I built AttendEase (biometric face login + router IP verification) and the GenAI Resume Analyzer (Gemini API ATS scoring).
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
                You can reach me directly via email at <a href="mailto:harshvardhan2672@gmail.com" style={{ textDecoration: 'underline', color: 'var(--color-accent)' }}>harshvardhan2672@gmail.com</a>, call me at <strong>+91 73106-66093</strong>, or connect on <a href="https://linkedin.com/in/harshvardhan-singh-negi-628857280" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: 'var(--color-blue)' }}>LinkedIn</a> and <a href="https://github.com/Harshvardhan00001" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>GitHub</a>.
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
              Have an opening, a freelance project, or an engineering role that needs a dedicated full-stack &amp; security builder? Drop a line anytime.
            </p>

            <a href="mailto:harshvardhan2672@gmail.com" className="btn-hand btn-hand-primary">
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
                <a href="https://github.com/Harshvardhan00001" target="_blank" rel="noopener noreferrer" className="footer-nav-link">
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://linkedin.com/in/harshvardhan-singh-negi-628857280" target="_blank" rel="noopener noreferrer" className="footer-nav-link">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://leetcode.com/u/Harshvardhan0001" target="_blank" rel="noopener noreferrer" className="footer-nav-link">
                  LeetCode
                </a>
              </li>
              <li>
                <a href="mailto:harshvardhan2672@gmail.com" className="footer-nav-link">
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
