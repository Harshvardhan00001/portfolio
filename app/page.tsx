'use client';

import React, { useState } from 'react';

export default function HarshvardhanPortfolio() {
  const [selectedTicket, setSelectedTicket] = useState<number>(0);

  const roleTickets = [
    {
      role: "Full-Stack Software Developer",
      fit: "ACTIVE INDUSTRY ROLE",
      fitColor: "geo-tag-violet",
      details: "Developing full-stack features with React, TypeScript, and Node.js. Functional testing on Sentinel, optimizing REST APIs, and building responsive UI interfaces.",
      cta: "View Full-Stack Work",
    },
    {
      role: "Cybersecurity & AppSec Analyst",
      fit: "IBM-PBEL VERIFIED",
      fitColor: "geo-tag-mint",
      details: "Hands-on vulnerability testing in DVWA, SQL Injection (SQLi) & Cross-Site Scripting (XSS) assessment, and HTTP/HTTPS traffic manipulation with Burp Suite.",
      cta: "View Security Work",
    },
    {
      role: "Real-Time & AI Systems Engineer",
      fit: "PROJECT LEAD",
      fitColor: "geo-tag-amber",
      details: "Architecting real-time bi-directional sync with Socket.io, Face-api.js biometric auth, router IP geofencing, and Google Gemini API semantic analysis.",
      cta: "View Real-Time Projects",
    },
  ];

  return (
    <div className="portfolio-page">
      {/* ============================================================
          TOP ANNOUNCEMENT BAR (INK SURFACE)
          ============================================================ */}
      <aside className="announcement-bar" aria-label="Current professional status">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--color-mint)' }}></span>
          <span>Harshvardhan Singh Negi · Engineering &amp; Applied Security Dossier</span>
        </div>
        <div style={{ display: 'flex', gap: '16px' }}>
          <span>Greater Noida, U.P.</span>
          <a href="#contact">Open to Opportunities →</a>
        </div>
      </aside>

      {/* ============================================================
          SITE NAVIGATION
          ============================================================ */}
      <header className="site-nav" role="banner">
        <div className="site-nav-inner">
          <a href="#" className="brand-badge" aria-label="Harshvardhan Singh Negi Portfolio Home">
            <span className="brand-dot" aria-hidden="true"></span>
            <span className="brand-title">H. S. Negi · Monad Archive</span>
          </a>

          <nav aria-label="Primary site navigation">
            <ul className="nav-links">
              <li className="nav-link-item"><a href="#projects">Projects</a></li>
              <li className="nav-link-item"><a href="#experience">Experience</a></li>
              <li className="nav-link-item"><a href="#skills">Skills</a></li>
              <li className="nav-link-item"><a href="#journey">Timeline</a></li>
              <li className="nav-link-item"><a href="#security">Cybersecurity</a></li>
              <li className="nav-link-item"><a href="#contact">Contact</a></li>
            </ul>
          </nav>

          <div style={{ display: 'flex', gap: '10px' }}>
            <a
              href="mailto:harshvardhan2672@gmail.com"
              className="btn btn-warm btn-sm"
              aria-label="Email Harshvardhan Singh Negi"
            >
              <span>Contact</span>
            </a>
            <a
              href="#contact"
              className="btn btn-primary btn-sm"
              aria-label="Download Resume"
            >
              <span>Resume</span>
            </a>
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* ============================================================
            HERO / OPENING STATEMENT & ARCHITECTURAL DOSSIER
            ============================================================ */}
        <section className="section-wrap" aria-labelledby="hero-heading">
          <div className="hero-grid">
            <div className="hero-text-col">
              <div className="hero-status-pill">
                <span className="hero-status-indicator" aria-hidden="true"></span>
                <span>B.Tech CSE (2023–2027) · Lloyd Institute of Engineering &amp; Technology</span>
              </div>

              <h1 id="hero-heading" className="hero-heading">
                Full-Stack Developer &amp; <span className="editorial-italic">Cybersecurity</span> Specialist.
              </h1>

              <p className="hero-paragraph text-relaxed">
                Software Developer Intern at <strong>NexusCzar Private Limited</strong> and former Cybersecurity Intern at{' '}
                <strong>IBM-PBEL</strong>. Building production web systems with React, TypeScript, and Node.js,
                real-time biometrics with Socket.io &amp; Gemini AI, and securing distributed infrastructure against critical vulnerabilities.
              </p>

              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">
                  <span>Explore Featured Works ↓</span>
                </a>
                <a href="#experience" className="btn btn-warm">
                  <span>Experience Record</span>
                </a>
                <a
                  href="mailto:harshvardhan2672@gmail.com"
                  className="btn btn-outline"
                  aria-label="Email Harshvardhan"
                >
                  <span>harshvardhan2672@gmail.com</span>
                </a>
              </div>

              {/* Direct Profile Links */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', paddingTop: '8px' }}>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="geo-tag geo-tag-violet"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="geo-tag geo-tag-mint"
                >
                  LinkedIn ↗
                </a>
                <a
                  href="https://leetcode.com"
                  target="_blank"
                  rel="noreferrer"
                  className="geo-tag geo-tag-amber"
                >
                  LeetCode ↗
                </a>
                <span className="geo-tag">+91 73106-66093</span>
              </div>
            </div>

            {/* Architectural Highlight Panel */}
            <div className="shape-assembly" aria-label="Professional and technical highlights">
              <div className="shape-arch-main">
                <span className="geo-tag geo-tag-mint" style={{ width: 'fit-content' }}>
                  Current Appointment
                </span>
                <div className="shape-arch-label">Software Developer Intern</div>
                <div className="shape-arch-sub">NexusCzar Private Limited · Sentinel Web Platform</div>
                <div style={{ marginTop: '8px' }}>
                  <span style={{ fontSize: '12px', color: 'var(--color-smoke)' }}>
                    Aug 2026 – Present · Greater Noida, U.P.
                  </span>
                </div>
              </div>

              <div className="shape-row-bottom">
                <div className="shape-card-amber">
                  <span className="shape-card-metric">2×</span>
                  <span className="shape-card-desc">Industry Internships (SDE + AppSec)</span>
                </div>
                <div className="shape-card-pink">
                  <span className="shape-card-metric">Core</span>
                  <span className="shape-card-desc">React · TypeScript · Node · Burp Suite</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            FACT STRIP / TECHNICAL INDEX BAND
            ============================================================ */}
        <section className="section-wrap" style={{ paddingTop: 0, paddingBottom: '32px' }} aria-label="Key Resume Highlights">
          <div className="fact-strip-wrapper">
            <div className="fact-strip-layered">
              <div className="fact-item">
                <span className="fact-number">02</span>
                <span className="fact-label">Industry Appointments</span>
                <span className="fact-subtext">Software Engineering @ NexusCzar &amp; Cybersecurity @ IBM-PBEL.</span>
              </div>

              <div className="fact-item">
                <span className="fact-number">2+</span>
                <span className="fact-label">Production Deployments</span>
                <span className="fact-subtext">AttendEase (Biometric Geofencing) &amp; GenAI Resume Analyzer.</span>
              </div>

              <div className="fact-item">
                <span className="fact-number">100%</span>
                <span className="fact-label">Anti-Proxy Integrity</span>
                <span className="fact-subtext">Face biometric authentication &amp; classroom router IP geofencing.</span>
              </div>

              <div className="fact-item">
                <span className="fact-number">AppSec</span>
                <span className="fact-label">Offensive &amp; Defensive</span>
                <span className="fact-subtext">Burp Suite, DVWA, SQLi &amp; XSS vulnerability analysis &amp; traffic manipulation.</span>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            PROJECTS & ENGINEERING DOSSIER
            ============================================================ */}
        <section id="projects" className="section-wrap" aria-labelledby="book-heading">
          <div className="book-container">
            <div className="book-panel">
              <span className="book-tab">
                Dossier · Applied Systems &amp; Security Engineering
              </span>

              <div className="book-header">
                <span className="geo-tag geo-tag-violet">Production Works</span>
                <h2 id="book-heading" className="book-title">
                  Featured Software Engineering Projects
                </h2>
                <p className="text-relaxed" style={{ marginTop: '10px' }}>
                  Engineered with modern full-stack architectures, real-time WebSockets,
                  biometric verification, and generative artificial intelligence.
                </p>
              </div>

              {/* Projects Stack Container (Card Deck Animation) */}
              <div className="projects-stack-container">
                {/* Project 1: AttendEase */}
                <article className="project-card" style={{ '--card-index': 0 } as React.CSSProperties}>
                  <div className="project-visual">
                    <div className="visual-silhouette-arch">
                      <div className="brand-dot" style={{ width: '12px', height: '12px', marginBottom: '4px' }}></div>
                      <span style={{ fontFamily: 'var(--font-untitled-serif)', fontSize: '20px' }}>AttendEase</span>
                      <span className="geo-tag geo-tag-mint">
                        Live · Open Source
                      </span>
                    </div>
                  </div>

                  <div className="project-body">
                    <div className="project-meta-row">
                      <span className="geo-tag geo-tag-mint">TypeScript</span>
                      <span className="geo-tag geo-tag-violet">Socket.io</span>
                      <span className="geo-tag geo-tag-amber">Face-api.js</span>
                    </div>

                    <h3 className="project-title">AttendEase Platform</h3>

                    <p className="project-desc">
                      Real-time classroom attendance system engineered to completely eliminate proxy attendance:
                    </p>

                    <ul style={{ paddingLeft: '18px', fontSize: '13px', color: 'var(--color-graphite)', lineHeight: '1.65', marginBottom: '16px' }}>
                      <li><strong>Anti-Proxy Authentication:</strong> Face biometric verification with Face-api.js and instructor-approval gates.</li>
                      <li><strong>Network Geofencing:</strong> Dynamically validates student vs. teacher router IPs to restrict check-ins strictly to classroom Wi-Fi.</li>
                      <li><strong>Real-Time Sync:</strong> Bi-directional Socket.io channel to dynamically control attendance windows and mark absentees.</li>
                      <li><strong>Domain Validation:</strong> Administrative email domain verification against official college rosters.</li>
                    </ul>

                    <div className="project-tech-tags">
                      <span className="tech-tag-chip">TypeScript</span>
                      <span className="tech-tag-chip">React</span>
                      <span className="tech-tag-chip">MongoDB</span>
                      <span className="tech-tag-chip">Express</span>
                      <span className="tech-tag-chip">Socket.io</span>
                    </div>

                    <div className="project-actions">
                      <a href="https://github.com" target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                        GitHub Repo ↗
                      </a>
                      <a href="#contact" className="btn btn-outline btn-sm">
                        Live Preview ↗
                      </a>
                    </div>
                  </div>
                </article>

                {/* Project 2: GenAI Resume Analyzer */}
                <article className="project-card" style={{ '--card-index': 1 } as React.CSSProperties}>
                  <div className="project-visual">
                    <div className="visual-silhouette-pill">
                      <div className="brand-dot" style={{ width: '12px', height: '12px', marginBottom: '4px', backgroundColor: 'var(--color-crimson)' }}></div>
                      <span style={{ fontFamily: 'var(--font-untitled-serif)', fontSize: '20px' }}>GenAI Analyzer</span>
                      <span className="geo-tag geo-tag-pink">
                        Gemini API · 2026
                      </span>
                    </div>
                  </div>

                  <div className="project-body">
                    <div className="project-meta-row">
                      <span className="geo-tag geo-tag-pink">Gemini AI</span>
                      <span className="geo-tag geo-tag-amber">JWT Auth</span>
                      <span className="geo-tag geo-tag-mint">Tailwind CSS</span>
                    </div>

                    <h3 className="project-title">GenAI Resume Analyzer</h3>

                    <p className="project-desc">
                      Intelligent ATS match scoring and semantic resume optimization engine:
                    </p>

                    <ul style={{ paddingLeft: '18px', fontSize: '13px', color: 'var(--color-graphite)', lineHeight: '1.65', marginBottom: '16px' }}>
                      <li><strong>AI Match Scoring:</strong> Leverages Google Gemini API to semantically compare candidate resumes against job descriptions and highlight missing keywords.</li>
                      <li><strong>Dual Portal Auth:</strong> Isolated workflows for Job-Seekers and Corporate Partners via JWT with secure HTTP-only cookies.</li>
                      <li><strong>Semantic Feedback Engine:</strong> Automated SWOT-style module pinpointing missing technical skills with actionable resume optimization steps.</li>
                    </ul>

                    <div className="project-tech-tags">
                      <span className="tech-tag-chip">React.js</span>
                      <span className="tech-tag-chip">Express.js</span>
                      <span className="tech-tag-chip">MongoDB</span>
                      <span className="tech-tag-chip">Tailwind CSS</span>
                      <span className="tech-tag-chip">Gemini API</span>
                    </div>

                    <div className="project-actions">
                      <a href="https://github.com" target="_blank" rel="noreferrer" className="btn btn-warm btn-sm">
                        GitHub Repo ↗
                      </a>
                      <a href="#contact" className="btn btn-outline btn-sm">
                        View Demo ↗
                      </a>
                    </div>
                  </div>
                </article>

                {/* Project 3: Sentinel Web Platform (NexusCzar) */}
                <article className="project-card" style={{ '--card-index': 2 } as React.CSSProperties}>
                  <div className="project-visual">
                    <div className="visual-silhouette-badge">
                      <div className="brand-dot" style={{ width: '12px', height: '12px', marginBottom: '4px', backgroundColor: 'var(--color-lake-blue)' }}></div>
                      <span style={{ fontFamily: 'var(--font-untitled-serif)', fontSize: '20px' }}>Sentinel Platform</span>
                      <span className="geo-tag geo-tag-amber">
                        NexusCzar · Production
                      </span>
                    </div>
                  </div>

                  <div className="project-body">
                    <div className="project-meta-row">
                      <span className="geo-tag geo-tag-amber">React</span>
                      <span className="geo-tag geo-tag-mint">TypeScript</span>
                      <span className="geo-tag geo-tag-violet">Node.js</span>
                    </div>

                    <h3 className="project-title">Sentinel Web Platform</h3>

                    <p className="project-desc">
                      Production full-stack engineering and quality testing for enterprise client software:
                    </p>

                    <ul style={{ paddingLeft: '18px', fontSize: '13px', color: 'var(--color-graphite)', lineHeight: '1.65', marginBottom: '16px' }}>
                      <li><strong>Feature Development:</strong> Developed and shipped responsive full-stack features using React, TypeScript, and Node.js.</li>
                      <li><strong>Functional Testing:</strong> Executed end-to-end functional testing on Sentinel, catching critical bugs before release.</li>
                      <li><strong>Optimization:</strong> Diagnosed defects, refined complex UI flows, and optimized backend REST API latency.</li>
                    </ul>

                    <div className="project-tech-tags">
                      <span className="tech-tag-chip">React</span>
                      <span className="tech-tag-chip">TypeScript</span>
                      <span className="tech-tag-chip">Node.js</span>
                      <span className="tech-tag-chip">REST APIs</span>
                      <span className="tech-tag-chip">Jest</span>
                    </div>

                    <div className="project-actions">
                      <a href="#experience" className="btn btn-primary btn-sm">
                        Internship Dossier ↓
                      </a>
                    </div>
                  </div>
                </article>
              </div>

              {/* Technical Skills Inventory */}
              <div id="skills" className="book-skills-section">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px' }}>
                  <div>
                    <span className="geo-tag geo-tag-amber">Technical Inventory</span>
                    <h3 style={{ fontSize: '26px', marginTop: '8px' }}>Technical Skills &amp; Stack</h3>
                  </div>
                  <span style={{ fontSize: '13px', color: 'var(--color-smoke)' }}>
                    Applied across Industry Internships &amp; Flagship Engineering Projects
                  </span>
                </div>

                <div className="skills-category-grid">
                  {/* Category 1: Languages */}
                  <div className="skill-category-box">
                    <h4 className="skill-category-title">01 / Languages</h4>
                    <div className="skill-badge-list">
                      <div className="skill-badge-item">
                        <span>TypeScript</span>
                        <span className="geo-tag geo-tag-violet" style={{ fontSize: '10px', padding: '2px 8px' }}>NexusCzar</span>
                      </div>
                      <div className="skill-badge-item">
                        <span>JavaScript (ES6+)</span>
                        <span className="geo-tag geo-tag-mint" style={{ fontSize: '10px', padding: '2px 8px' }}>Advanced</span>
                      </div>
                      <div className="skill-badge-item">
                        <span>C++ (CPP)</span>
                        <span className="geo-tag geo-tag-amber" style={{ fontSize: '10px', padding: '2px 8px' }}>DSA Core</span>
                      </div>
                      <div className="skill-badge-item">
                        <span>Python</span>
                        <span className="geo-tag geo-tag-pink" style={{ fontSize: '10px', padding: '2px 8px' }}>AI / Scripting</span>
                      </div>
                      <div className="skill-badge-item">
                        <span>SQL</span>
                        <span className="geo-tag geo-tag-violet" style={{ fontSize: '10px', padding: '2px 8px' }}>Postgres/MySQL</span>
                      </div>
                    </div>
                  </div>

                  {/* Category 2: Frontend & Backend */}
                  <div className="skill-category-box">
                    <h4 className="skill-category-title">02 / Web Engineering</h4>
                    <div className="skill-badge-list">
                      <div className="skill-badge-item">
                        <span>React</span>
                        <span className="geo-tag geo-tag-violet" style={{ fontSize: '10px', padding: '2px 8px' }}>Production</span>
                      </div>
                      <div className="skill-badge-item">
                        <span>Node.js</span>
                        <span className="geo-tag geo-tag-mint" style={{ fontSize: '10px', padding: '2px 8px' }}>Full-Stack</span>
                      </div>
                      <div className="skill-badge-item">
                        <span>Express.js</span>
                        <span className="geo-tag geo-tag-amber" style={{ fontSize: '10px', padding: '2px 8px' }}>REST APIs</span>
                      </div>
                      <div className="skill-badge-item">
                        <span>Tailwind CSS</span>
                        <span className="geo-tag geo-tag-pink" style={{ fontSize: '10px', padding: '2px 8px' }}>Responsive UI</span>
                      </div>
                      <div className="skill-badge-item">
                        <span>Socket.io</span>
                        <span className="geo-tag geo-tag-violet" style={{ fontSize: '10px', padding: '2px 8px' }}>Real-Time</span>
                      </div>
                    </div>
                  </div>

                  {/* Category 3: Databases & DevOps */}
                  <div className="skill-category-box">
                    <h4 className="skill-category-title">03 / Cloud &amp; Infra</h4>
                    <div className="skill-badge-list">
                      <div className="skill-badge-item">
                        <span>PostgreSQL &amp; MySQL</span>
                        <span className="geo-tag geo-tag-mint" style={{ fontSize: '10px', padding: '2px 8px' }}>Relational</span>
                      </div>
                      <div className="skill-badge-item">
                        <span>MongoDB</span>
                        <span className="geo-tag geo-tag-violet" style={{ fontSize: '10px', padding: '2px 8px' }}>NoSQL</span>
                      </div>
                      <div className="skill-badge-item">
                        <span>Redis</span>
                        <span className="geo-tag geo-tag-amber" style={{ fontSize: '10px', padding: '2px 8px' }}>Caching</span>
                      </div>
                      <div className="skill-badge-item">
                        <span>Docker &amp; Containers</span>
                        <span className="geo-tag geo-tag-pink" style={{ fontSize: '10px', padding: '2px 8px' }}>DevOps</span>
                      </div>
                      <div className="skill-badge-item">
                        <span>Git &amp; Linux CLI</span>
                        <span className="geo-tag geo-tag-mint" style={{ fontSize: '10px', padding: '2px 8px' }}>Tooling</span>
                      </div>
                    </div>
                  </div>

                  {/* Category 4: Cybersecurity & Architecture */}
                  <div className="skill-category-box">
                    <h4 className="skill-category-title">04 / Security &amp; AppSec</h4>
                    <div className="skill-badge-list">
                      <div className="skill-badge-item">
                        <span>Burp Suite</span>
                        <span className="geo-tag geo-tag-mint" style={{ fontSize: '10px', padding: '2px 8px' }}>IBM-PBEL</span>
                      </div>
                      <div className="skill-badge-item">
                        <span>SQLi &amp; XSS Auditing</span>
                        <span className="geo-tag geo-tag-violet" style={{ fontSize: '10px', padding: '2px 8px' }}>DVWA Labs</span>
                      </div>
                      <div className="skill-badge-item">
                        <span>Traffic Analysis</span>
                        <span className="geo-tag geo-tag-amber" style={{ fontSize: '10px', padding: '2px 8px' }}>Wireshark</span>
                      </div>
                      <div className="skill-badge-item">
                        <span>System Design</span>
                        <span className="geo-tag geo-tag-pink" style={{ fontSize: '10px', padding: '2px 8px' }}>Microservices</span>
                      </div>
                      <div className="skill-badge-item">
                        <span>Computer Networks</span>
                        <span className="geo-tag geo-tag-mint" style={{ fontSize: '10px', padding: '2px 8px' }}>Protocols</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            CHRONOLOGICAL TIMELINE (SEQUENTIAL CAREER GROWTH)
            ============================================================ */}
        <section id="journey" className="section-wrap timeline-section" aria-labelledby="journey-heading">
          <div className="timeline-header">
            <span className="geo-tag geo-tag-mint">Progression Index</span>
            <h2 id="journey-heading" style={{ fontSize: 'clamp(28px, 3.5vw, 44px)', marginTop: '12px' }}>
              Academic &amp; Professional Timeline
            </h2>
            <p className="text-relaxed" style={{ marginTop: '10px' }}>
              From foundational engineering studies at Lloyd Institute to hands-on cybersecurity research
              at IBM-PBEL and production software delivery at NexusCzar.
            </p>
          </div>

          <div className="timeline-strip-container">
            <div className="timeline-connecting-line" aria-hidden="true"></div>

            {/* Step 1 */}
            <div className="timeline-step">
              <div className="step-number-shape">01</div>
              <div className="step-content-card">
                <span className="step-year-badge">2023 – 2024 · Foundation</span>
                <h3 className="step-title">Engineering Core</h3>
                <p className="step-description">
                  Enrolled in B.Tech CSE at Lloyd Institute, Greater Noida. Built strong
                  command over C++, Python, Data Structures, Algorithms, Computer Networks, and DBMS.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="timeline-step">
              <div className="step-number-shape">02</div>
              <div className="step-content-card">
                <span className="step-year-badge">Aug – Oct 2025 · Security</span>
                <h3 className="step-title">IBM-PBEL Internship</h3>
                <p className="step-description">
                  Conducted web application security testing on DVWA. Performed hands-on exploitation
                  of SQLi and XSS vulnerabilities, and used Burp Suite to intercept and analyze HTTP/HTTPS traffic.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="timeline-step">
              <div className="step-number-shape">03</div>
              <div className="step-content-card">
                <span className="step-year-badge">Mar – Jun 2026 · Systems</span>
                <h3 className="step-title">GenAI &amp; AttendEase</h3>
                <p className="step-description">
                  Shipped GenAI Resume Analyzer using Google Gemini API &amp; JWT auth. Built AttendEase
                  with biometric face verification, router IP geofencing, and real-time Socket.io channels.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="timeline-step">
              <div className="step-number-shape">04</div>
              <div className="step-content-card">
                <span className="step-year-badge">Aug 2026 – Present · Production</span>
                <h3 className="step-title">NexusCzar SDE Intern</h3>
                <p className="step-description">
                  Developing and shipping production features with React, TypeScript, and Node.js.
                  Running functional tests on Sentinel platform and optimizing backend API performance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECURITY & VALUE PROPOSITION (PERIWINKLE PANEL)
            ============================================================ */}
        <section id="security" className="section-wrap" aria-labelledby="competencies-heading">
          <div className="benefits-mint-panel">
            <div style={{ maxWidth: '680px' }}>
              <span className="geo-tag geo-tag-violet">Security Philosophy</span>
              <h2 id="competencies-heading" style={{ fontSize: 'clamp(28px, 3.4vw, 40px)', marginTop: '12px' }}>
                Full-Stack Velocity with Security-First Rigor
              </h2>
              <p className="text-relaxed" style={{ marginTop: '8px' }}>
                With hands-on experience in both web development and cybersecurity, I architect
                software systems to resist exploitation from day zero.
              </p>
            </div>

            <div className="benefits-grid">
              <div className="benefit-card">
                <div className="benefit-icon-badge">01</div>
                <h3 className="benefit-title">Defensive Coding</h3>
                <p className="benefit-text">
                  Direct understanding of attack vectors (SQLi, XSS, CSRF) gained at IBM-PBEL; I build
                  sanitized inputs, parameterized queries, and strict HTTP-only cookie sessions.
                </p>
              </div>

              <div className="benefit-card">
                <div className="benefit-icon-badge">02</div>
                <h3 className="benefit-title">Real-Time Event Sync</h3>
                <p className="benefit-text">
                  Demonstrated mastery of Socket.io bi-directional messaging, dynamic session control,
                  and low-latency updates as proven in the AttendEase classroom platform.
                </p>
              </div>

              <div className="benefit-card">
                <div className="benefit-icon-badge">03</div>
                <h3 className="benefit-title">Applied AI Integration</h3>
                <p className="benefit-text">
                  Practical experience integrating modern LLM APIs (Google Gemini API) for semantic
                  matching, keyword extraction, and automated actionable feedback loops.
                </p>
              </div>

              <div className="benefit-card">
                <div className="benefit-icon-badge">04</div>
                <h3 className="benefit-title">Functional QA &amp; Testing</h3>
                <p className="benefit-text">
                  Executing functional test suites on enterprise platforms like Sentinel at NexusCzar,
                  identifying critical regression bugs and driving application reliability.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            WORK EXPERIENCE / DOSSIER ENTRIES
            ============================================================ */}
        <section id="experience" className="section-wrap quotes-section" aria-labelledby="experience-heading">
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 48px' }}>
            <span className="geo-tag geo-tag-amber">Industry Appointments</span>
            <h2 id="experience-heading" style={{ fontSize: 'clamp(28px, 3.4vw, 40px)', marginTop: '12px' }}>
              Internship Roles &amp; Responsibilities
            </h2>
          </div>

          <div className="quotes-grid">
            {/* Experience Card 1: NexusCzar */}
            <div className="speech-panel">
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
                  <span className="geo-tag geo-tag-violet">Aug 2026 – Present</span>
                  <span className="geo-tag geo-tag-mint">Greater Noida, U.P.</span>
                </div>
                <h3 style={{ fontSize: '22px', marginBottom: '4px' }}>Software Developer Intern</h3>
                <h4 style={{ marginBottom: '16px' }}>NexusCzar Private Limited</h4>
                <ul style={{ paddingLeft: '18px', fontSize: '14px', color: 'var(--color-graphite)', lineHeight: '1.65' }}>
                  <li>Developed and shipped full-stack features across multiple web applications using React, TypeScript, and Node.js.</li>
                  <li>Executed functional testing on the Sentinel web platform, identifying critical bugs and improving system reliability.</li>
                  <li>Troubleshot application defects, resolved UI issues, and optimized backend API performance.</li>
                </ul>
              </div>

              <div className="speech-author-row" style={{ marginTop: '24px' }}>
                <div className="author-avatar">NC</div>
                <div className="author-info">
                  <h4>NexusCzar Engineering</h4>
                  <p>Enterprise Web Applications &amp; Platform QA</p>
                </div>
              </div>
            </div>

            {/* Experience Card 2: IBM-PBEL */}
            <div className="speech-panel">
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
                  <span className="geo-tag geo-tag-amber">Aug 2025 – Oct 2025</span>
                  <span className="geo-tag geo-tag-pink">Virtual Internship</span>
                </div>
                <h3 style={{ fontSize: '22px', marginBottom: '4px' }}>Cybersecurity Intern</h3>
                <h4 style={{ marginBottom: '16px' }}>IBM-PBEL</h4>
                <ul style={{ paddingLeft: '18px', fontSize: '14px', color: 'var(--color-graphite)', lineHeight: '1.65' }}>
                  <li>Conducted web application security testing in a controlled lab environment using DVWA, identifying and analyzing common security vulnerabilities.</li>
                  <li>Performed hands-on exploitation and assessment of SQL Injection (SQLi) and Cross-Site Scripting (XSS) vulnerabilities, gaining practical knowledge of attack methodologies.</li>
                  <li>Utilized Burp Suite to intercept, inspect, and manipulate HTTP/HTTPS traffic for vulnerability discovery and validation.</li>
                </ul>
              </div>

              <div className="speech-author-row" style={{ marginTop: '24px' }}>
                <div className="author-avatar">IBM</div>
                <div className="author-info">
                  <h4>IBM-PBEL Security Division</h4>
                  <p>Vulnerability Assessment &amp; Web Penetration Testing</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            ROLE FIT MATRIX (INTERACTIVE)
            ============================================================ */}
        <section className="section-wrap tickets-section" aria-labelledby="roles-heading">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <span className="geo-tag geo-tag-violet">Hiring Alignment</span>
              <h2 id="roles-heading" style={{ fontSize: 'clamp(28px, 3.4vw, 40px)', marginTop: '10px' }}>
                Role Specialization &amp; Engineering Fit
              </h2>
              <p className="text-relaxed" style={{ marginTop: '6px' }}>
                Select a target domain to review corresponding project artifacts and technical competencies.
              </p>
            </div>
            <span className="geo-tag geo-tag-mint">Interactive Selection</span>
          </div>

          <div className="tickets-list" role="radiogroup" aria-label="Role specializations">
            {roleTickets.map((ticket, index) => {
              const isSelected = selectedTicket === index;
              return (
                <div
                  key={ticket.role}
                  role="radio"
                  aria-checked={isSelected}
                  tabIndex={0}
                  className={`comparison-ticket ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => setSelectedTicket(index)}
                  onKeyDown={(e) => {
                    if (e.key === ' ' || e.key === 'Enter') {
                      e.preventDefault();
                      setSelectedTicket(index);
                    }
                  }}
                >
                  <div className="ticket-choice-col">
                    <span className={`geo-tag ${ticket.fitColor}`} style={{ fontSize: '11px', padding: '2px 8px' }}>
                      {ticket.fit}
                    </span>
                    <h3 className="ticket-role-name">{ticket.role}</h3>
                  </div>

                  <div className="ticket-details-col">
                    <p>{ticket.details}</p>
                  </div>

                  <div className="ticket-action-col">
                    <button
                      type="button"
                      className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-outline'}`}
                      tabIndex={-1}
                    >
                      <span>{isSelected ? 'Track Selected' : 'Inspect Details'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ============================================================
            CONTACT & INSET INK FOOTER
            ============================================================ */}
        <section id="contact" className="closing-mint-cover" aria-labelledby="contact-heading">
          <div className="closing-statement-box">
            <span className="geo-tag geo-tag-violet">Direct Inquiries</span>
            <h2 id="contact-heading" className="closing-headline">
              Ready to architect, build, and secure software systems.
            </h2>
            <p className="closing-subtext">
              Currently working as a Software Developer Intern at NexusCzar while pursuing B.Tech CSE at Lloyd Institute (2023–2027). Open to full-stack, backend, and security roles.
            </p>

            <div className="contact-pill-bar">
              <span>harshvardhan2672@gmail.com</span>
              <span>·</span>
              <span>+91 73106-66093</span>
              <span>·</span>
              <span>Greater Noida, U.P.</span>
            </div>

            <div className="closing-actions-row">
              <a
                href="mailto:harshvardhan2672@gmail.com?subject=Opportunity%20-%20Harshvardhan%20Singh%20Negi"
                className="btn btn-primary"
              >
                <span>Send Direct Email →</span>
              </a>

              <a
                href="tel:7310666093"
                className="btn btn-warm"
              >
                <span>Call +91 73106-66093</span>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                <span>LinkedIn Profile ↗</span>
              </a>
            </div>
          </div>

          {/* Inset Ink/Slate Footer */}
          <footer className="inset-slate-footer" role="contentinfo">
            <div className="footer-grid">
              <div className="footer-col">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                  <span className="brand-dot" style={{ backgroundColor: 'var(--color-mint)' }}></span>
                  <span style={{ fontFamily: 'var(--font-untitled-serif)', fontSize: '18px', color: '#ffffff' }}>
                    Harshvardhan Singh Negi
                  </span>
                </div>
                <p>
                  Bachelor of Technology in Computer Science and Engineering (2023 – 2027)<br />
                  Lloyd Institute of Engineering &amp; Technology, Greater Noida, U.P.
                </p>
                <div style={{ marginTop: '16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <span className="geo-tag geo-tag-mint" style={{ color: '#0d4b2e' }}>NexusCzar SDE Intern</span>
                  <span className="geo-tag geo-tag-amber" style={{ color: '#5c4709' }}>IBM-PBEL Alum</span>
                </div>
              </div>

              <div className="footer-col">
                <h4>Index Links</h4>
                <ul className="footer-links-list">
                  <li><a href="#projects">AttendEase Platform</a></li>
                  <li><a href="#projects">GenAI Resume Analyzer</a></li>
                  <li><a href="#experience">NexusCzar &amp; IBM-PBEL Experience</a></li>
                  <li><a href="#skills">Technical Repertoire</a></li>
                  <li><a href="#journey">Sequential Timeline</a></li>
                </ul>
              </div>

              <div className="footer-col">
                <h4>Communication</h4>
                <ul className="footer-links-list">
                  <li><a href="mailto:harshvardhan2672@gmail.com">harshvardhan2672@gmail.com</a></li>
                  <li><a href="tel:7310666093">+91 73106-66093</a></li>
                  <li><a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn Profile ↗</a></li>
                  <li><a href="https://github.com" target="_blank" rel="noreferrer">GitHub Profile ↗</a></li>
                  <li><a href="https://leetcode.com" target="_blank" rel="noreferrer">LeetCode Profile ↗</a></li>
                </ul>
              </div>
            </div>

            <div className="footer-bottom-row">
              <span>© 2026 Harshvardhan Singh Negi. All rights reserved.</span>
              <span>Typeset in Untitled Serif &amp; ABC Diatype Mono under Monad Design System.</span>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}
