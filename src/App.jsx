import React, { useEffect, useMemo, useState, useRef } from 'react';
import './styles.css';
import reiImage from './assets/rei.png';

function NavLink({ href, children }) {
  return (
    <a href={href} onClick={() => window.dispatchEvent(new CustomEvent('nav:link-click'))}>
      {children}
    </a>
  );
}

const CONTENT = {
  name: 'Ware Dickson Tiebebedigha',
  title: 'Fullstack Developer',
  eyebrow: 'Fullstack Developer | Mobile Application Developer',
  heroHighlight: 'Fullstack & Mobile Developer',
  heroCopy:
    'Building responsive web and cross-platform mobile experiences with React and Flutter. Awarded Programmer of the Year at Wellspring University (2025).',
  stats: [
    { num: '3+', label: 'Years building' },
    { num: '10+', label: 'Projects shipped' },
    { num: 'A11y', label: 'Accessibility-first' },
  ],
  projects: [
    {
      title: 'Bounce',
      description:
        "A recreation of the classic Nokia 'Bounce' game rebuilt in Flutter with touch drag controls, platform-hopping physics, collectible stars, and persistent high scores.",
      tags: ['Flutter', 'Dart', 'Game Dev', 'Mobile Game', 'Physics'],
      liveHref: null,
      codeHref: 'https://github.com/WTiebebedigha22/bounce',
    },
    {
      title: 'CycleSync (PCOS Tracker)',
      description:
        'A Flutter wellness app for tracking PCOS symptoms, menstrual cycles, medication, hydration, and mood—built on Supabase with Riverpod state management and a calming feminine UI.',
      tags: ['Flutter', 'Dart', 'Supabase', 'Riverpod', 'Health Tech'],
      liveHref: null,
      codeHref: 'https://github.com/WTiebebedigha22/pcos_tracker',
    },
    {
      title: 'Eventra',
      description:
        'A Flutter mobile app connecting event planners/vendors with customers—features vendor discovery, in-app chat, booking/scheduling, ratings, and geo-location search, backed by Firebase.',
      tags: ['Flutter', 'Dart', 'Firebase', 'Booking Platform', 'Geo Location'],
      liveHref: null,
      codeHref: 'https://github.com/WTiebebedigha22/Eventra',
    },
    {
      title: 'Water Quality Prediction',
      description:
        'An ML classification project predicting water potability from chemical/quality indicators (pH, hardness, chloramines, etc.), comparing Logistic Regression, Random Forest, SVM, KNN, and XGBoost; includes a deployed Flask demo.',
      tags: ['Python', 'scikit-learn', 'Flask', 'ML Classification'],
      liveHref: null,
      codeHref: 'https://github.com/WTiebebedigha22/Water-Quality-Prediction-main',
    },
    {
      title: 'Fraud Detector from Financial Documents',
      description:
        'An LSTM-based fraud detection model for financial documents/transactions.',
      tags: ['Python', 'LSTM', 'Deep Learning', 'Fraud Detection'],
      liveHref: null,
      codeHref: 'https://github.com/WTiebebedigha22/Fraud-Detector-from-finical-documents',
    },
    {
      title: 'BAABFest',
      description:
        'A website for festival management and event coordination with real-time updates and user engagement features. Built as a contract project for Benin Art & Books Festival.',
      tags: ['React', 'Web Development', 'Event Management'],
      liveHref: null,
      codeHref: 'https://github.com/WTiebebedigha22/BAABFest',
    },
    {
      title: 'ProbeWork',
      description: 'A React + Vite website.',
      tags: ['React', 'Vite', 'JavaScript', 'CSS'],
      liveHref: 'https://probework.vercel.app',
      codeHref: 'https://github.com/WTiebebedigha22/probework',
    },
    {
      title: 'BravelionHoldings',
      description:
        'A React + Vite website/landing page for "Bravelion Holdings." Contract project delivering clean, maintainable code.',
      tags: ['React', 'Vite', 'JavaScript', 'CSS'],
      liveHref: 'https://bravelion-holdings.vercel.app',
      codeHref: 'https://github.com/WTiebebedigha22/BravelionHoldings',
    },
  ],
  about: {
    title: 'Turning Ideas into Functional Designs',
    subtitle: 'Creating Awesome Online Experiences',
    description:
      'I design captivating and user-friendly interfaces that transform concepts into tangible outcomes, emphasizing results-driven design.',
    stats: [
      { num: '3+', label: 'Years of Experience' },
      { num: '10+', label: 'Projects Completed' },
      { num: '8+', label: 'Satisfied Clients' },
    ],
    testimonial: {
      name: 'James Hilaron',
      rating: 4.5,
      text: 'Working with Ware was a fantastic experience. His designs were top-notch!',
    },
  },
  skills: {
    frontend: ['React', 'HTML', 'CSS', 'JavaScript', 'Flutter'],
    backend: ['RESTful APIs', 'Application Security', 'Deployment', 'Code Review'],
    product: ['Git', 'Agile / Scrum', 'Mentoring', 'Style Guides', 'Component Libraries'],
  },
  experience: [
    {
      role: 'Web Developer (Contract)',
      period: 'Sep 2023 - Sep 2024',
      company: 'Benin Art & Books Festival (BAABFest), Benin City, Edo',
      achievements: [
        'Built and maintained responsive websites using HTML, CSS, and JavaScript, ensuring consistent performance across browsers and devices.',
        'Set up Git-based version control workflows to track changes and coordinate work across the project.',
        'Hardened site security by addressing common vulnerabilities, reducing exposure to potential threats.',
        'Defined shared style guides and component libraries used by the development team to maintain design consistency.',
        'Improved site accessibility to meet usability standards for a broader range of users.',
      ],
    },
    {
      role: 'Mobile Application Developer (Internship)',
      period: 'May 2025 - Oct 2025',
      company: 'NeoCloud, Gwarinpa, FCT',
      achievements: [
        'Developed cross-platform iOS and Android apps using Flutter, contributing features from design through release.',
        'Reviewed team code submissions, catching bugs and enforcing coding standards before merge.',
        'Mentored junior developers on best practices and debugging techniques.',
        'Worked cross-functionally with design and QA to scope, build, and ship new features on schedule.',
        'Applied agile/sprint workflows to keep development on track and deliver iteratively.',
      ],
    },
    {
      role: 'Web Developer (Contract)',
      period: 'Feb 2026 - Jul 2026',
      company: 'Bravelion Holdings, Gwarinpa, FCT',
      achievements: [
        'Delivered clean, maintainable code for multiple client projects using React.',
        'Migrated legacy interfaces to React components, improving maintainability and load performance.',
        'Identified and fixed cross-browser inconsistencies to ensure a consistent client-facing experience.',
        'Collaborated with clients and stakeholders to translate requirements into style guides and reusable components.',
        'Applied secure coding practices to reduce risk of common web vulnerabilities.',
      ],
    },
  ],
  contact: {
    email: 'wtiebebedigha1@gmail.com',
    phone: '090-639-99255',
    location: 'Port Harcourt, Rivers',
    github: 'https://github.com/WTiebebedigha22',
    linkedin: null,
    privacyLabel: null,
  },
};

// --- Animation helper component ---
function AnimatedSection({ children, className = '', delay = 0 }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`animate-on-scroll ${isVisible ? 'visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const year = useMemo(() => new Date().getFullYear(), []);

  useEffect(() => {
    const onLinkClick = () => setNavOpen(false);
    window.addEventListener('nav:link-click', onLinkClick);
    return () => window.removeEventListener('nav:link-click', onLinkClick);
  }, []);

  useEffect(() => {
    const onDocClick = (e) => {
      const target = e.target;
      const toggle = document.querySelector('.nav-toggle');
      const menu = document.getElementById('nav-menu');
      if (!toggle || !menu) return;
      if (target instanceof Element && (toggle.contains(target) || menu.contains(target))) return;
      setNavOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  const TechIcons = {
    React: () => (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="4" stroke="currentColor"/>
        <ellipse cx="12" cy="12" rx="8" ry="4" stroke="currentColor"/>
        <ellipse cx="12" cy="12" rx="4" ry="8" stroke="currentColor" transform="rotate(45, 12, 12)"/>
      </svg>
    ),
    HTML: () => (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
        <path d="M4 2l1.5 18.5L12 22l6.5-1.5L20 2H4zm13.6 5.2H7.3l.3 3.6h9.8l-.4 4.8-4.9 1.4-5.2-1.4-.4-4.8h3.7l.3 2.2 2.1.6 2.1-.6.3-2.2H7l-.6-3.6h11.6l-.4 3.6z"/>
      </svg>
    ),
    CSS: () => (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
        <path d="M4 2l1.5 18.5L12 22l6.5-1.5L20 2H4zm13.6 5.2H7.3l.3 3.6h9.8l-.4 4.8-4.9 1.4-5.2-1.4-.4-4.8h3.7l.3 2.2 2.1.6 2.1-.6.3-2.2H7l-.6-3.6h11.6l-.4 3.6z"/>
      </svg>
    ),
    JavaScript: () => (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
        <path d="M2 2h20v20H2V2zm12.8 10.2c-.4-.3-.8-.5-1.2-.6-.4-.1-.7-.2-1-.3-.3-.1-.5-.2-.8-.3-.3-.1-.5-.3-.7-.5-.2-.2-.3-.4-.5-.7-.1-.3-.2-.6-.2-1 0-.4.1-.8.3-1.1.2-.3.5-.6.9-.8.4-.2.8-.4 1.3-.5.5-.1 1-.1 1.6-.1.6 0 1.1.1 1.6.3.5.2.9.4 1.3.8.4.4.7.8.9 1.3h-2.1c-.2-.3-.4-.5-.7-.7-.3-.2-.6-.3-1-.3-.4 0-.8.1-1 .3-.2.2-.4.4-.4.7 0 .3.1.5.3.7.2.2.5.4.8.5.3.1.7.3 1.1.5.4.2.8.5 1.1.8.3.3.5.7.7 1.1.2.4.3.9.3 1.4 0 .5-.1 1-.3 1.4-.2.4-.5.8-.9 1.1-.4.3-.8.5-1.3.7-.5.2-1.1.3-1.7.3-.6 0-1.2-.1-1.7-.3-.5-.2-1-.4-1.4-.8-.4-.4-.7-.8-.9-1.3h2.1c.2.4.5.7.8.9.3.2.7.3 1.1.3.4 0 .8-.1 1-.3.2-.2.4-.4.4-.7 0-.3-.1-.5-.3-.7z"/>
      </svg>
    ),
    Flutter: () => (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
      </svg>
    ),
    'RESTful APIs': () => (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/>
        <path d="M2 12h20" stroke="currentColor"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
    'Application Security': () => (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <path d="M12 12v-4" stroke="currentColor"/>
        <circle cx="12" cy="16" r="1" fill="currentColor"/>
      </svg>
    ),
    Deployment: () => (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor"/>
        <path d="M2 17l10 5 10-5" stroke="currentColor"/>
        <path d="M2 12l10 5 10-5" stroke="currentColor"/>
      </svg>
    ),
    'Code Review': () => (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"/>
        <path d="M14 2v6h6" stroke="currentColor"/>
        <path d="M9 15l2 2 4-4" stroke="currentColor"/>
      </svg>
    ),
    Git: () => (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
        <path d="M22.5 11.5L12.5 1.5c-.6-.6-1.5-.6-2.1 0L1.5 10.4c-.6.6-.6 1.5 0 2.1l8.9 8.9c.6.6 1.5.6 2.1 0l8.9-8.9c.6-.6.6-1.5 0-2.1zm-10 8.9l-8.9-8.9 1.4-1.4 7.5 7.5-1.4 2.8zm3.5-3.5l-7.5-7.5 1.4-1.4 6.1 6.1 2.8-1.4-7.5 7.5-2.8-2.8z"/>
      </svg>
    ),
    'Agile / Scrum': () => (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" stroke="currentColor"/>
        <path d="M12 6v6l4 2" stroke="currentColor"/>
      </svg>
    ),
    Mentoring: () => (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor"/>
        <circle cx="9" cy="7" r="4" stroke="currentColor"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" stroke="currentColor"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor"/>
      </svg>
    ),
    'Style Guides': () => (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16v16H4z" stroke="currentColor"/>
        <path d="M8 8h8v2H8z" stroke="currentColor"/>
        <path d="M8 12h6v2H8z" stroke="currentColor"/>
      </svg>
    ),
    'Component Libraries': () => (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="20" rx="2" stroke="currentColor"/>
        <path d="M8 8h8v8H8z" stroke="currentColor"/>
        <path d="M8 12h8" stroke="currentColor"/>
        <path d="M12 8v8" stroke="currentColor"/>
      </svg>
    ),
  };

  const renderSkillWithIcon = (skill) => {
    const IconComponent = TechIcons[skill];
    return (
      <span className="chip-modern" key={skill}>
        {IconComponent && <span className="chip-icon">{IconComponent()}</span>}
        {skill}
      </span>
    );
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header" role="banner">
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label="Home">
            <span className="brand-mark" aria-hidden="true" />
            <span className="brand-text">{CONTENT.name}</span>
          </a>

          <nav className="nav" aria-label="Primary">
            <button
              className="nav-toggle"
              type="button"
              aria-expanded={navOpen}
              aria-controls="nav-menu"
              onClick={() => setNavOpen((v) => !v)}
            >
              Menu
            </button>

            <ul id="nav-menu" className="nav-menu" data-visible={navOpen}>
              <li><NavLink href="#projects">Projects</NavLink></li>
              <li><NavLink href="#experience">Experience</NavLink></li>
              <li><NavLink href="#about">About</NavLink></li>
              <li><NavLink href="#skills">Skills</NavLink></li>
              <li><NavLink href="#contact">Contact</NavLink></li>
            </ul>
          </nav>

          <a className="cta" href="#contact">Let's talk</a>
        </div>
      </header>

      <main id="main">
        {/* Hero Section */}
        <section className="hero" id="top" aria-label="Intro">
          <div className="container hero-grid">
            <AnimatedSection className="hero-copy" delay={100}>
              <p className="eyebrow">{CONTENT.eyebrow}</p>
              <h1>
                {CONTENT.title}
                <span className="highlight"> &amp; Mobile Developer</span>
              </h1>
              <p className="lede">{CONTENT.heroCopy}</p>

              <div className="hero-actions">
                <a className="btn primary" href="#projects">View projects</a>
                <a className="btn ghost" href="#experience">Experience</a>
              </div>

              <div className="hero-stats" role="list" aria-label="Highlights">
                {CONTENT.stats.map((stat) => (
                  <div className="stat" role="listitem" key={stat.label}>
                    <div className="stat-num">{stat.num}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection className="hero-visual" delay={300}>
              <div className="glow" />
              <div className="hero-image-wrapper">
                <img 
                  src={reiImage} 
                  alt="Ware Tiebebedigha - Fullstack Developer" 
                  className="hero-image"
                />
              </div>

              <div className="floating">
                <span className="float-label">React</span>
                <span className="float-label">Flutter</span>
                <span className="float-label">Fullstack</span>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Projects Section */}
        <section className="section" id="projects" aria-label="Projects">
          <div className="container">
            <AnimatedSection className="section-head">
              <h2>Projects</h2>
              <p className="section-sub">
                A selection of work—each designed for clarity, speed, and real-world usefulness.
              </p>
            </AnimatedSection>

            <div className="grid cards">
              {CONTENT.projects.map((p, idx) => {
                const mediaClass = idx === 1 ? 'card-media card-media--alt' : idx === 2 ? 'card-media card-media--third' : 'card-media';
                return (
                  <AnimatedSection key={p.title} className="card" delay={idx * 100}>
                    <div className={mediaClass} aria-hidden="true" />
                    <div className="card-content">
                      <h3>{p.title}</h3>
                      <p className="muted">{p.description}</p>
                      <ul className="taglist" aria-label={`Tech stack for ${p.title}`}>
                        {p.tags.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                      <div className="card-actions">
                        <a className="link" href={p.liveHref || '#'} aria-label={`${p.title} live link`}>
                          Live
                        </a>
                        <a className="link" href={p.codeHref} target="_blank" rel="noreferrer">
                          Code
                        </a>
                      </div>
                    </div>
                  </AnimatedSection>
                );
              })}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="section section-alt" id="experience" aria-label="Experience">
          <div className="container">
            <AnimatedSection className="section-head">
              <h2>Experience</h2>
              <p className="section-sub">
                Contract and internship roles building responsive web and cross-platform mobile applications.
              </p>
            </AnimatedSection>

            <div className="experience-list">
              {CONTENT.experience.map((exp, idx) => (
                <AnimatedSection key={exp.role} className="experience-card" delay={idx * 150}>
                  <div className="exp-header">
                    <div>
                      <h3>{exp.role}</h3>
                      <p className="exp-company">{exp.company}</p>
                    </div>
                    <span className="exp-period">{exp.period}</span>
                  </div>
                  <ul className="exp-achievements">
                    {exp.achievements.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="section" id="about" aria-label="About">
          <div className="container">
            <div className="about-wrapper">
              <AnimatedSection className="about-header" delay={100}>
                <span className="about-badge">About Me</span>
                <h2>{CONTENT.about.title}</h2>
                <h3>{CONTENT.about.subtitle}</h3>
                <p className="about-description">{CONTENT.about.description}</p>
                <a className="btn primary" href="#contact">Let's Collaborate</a>
              </AnimatedSection>

              <AnimatedSection className="about-testimonial" delay={200}>
                <div className="testimonial-card">
                  <div className="testimonial-header">
                    <span className="testimonial-name">{CONTENT.about.testimonial.name}</span>
                    <span className="testimonial-rating">⭐ {CONTENT.about.testimonial.rating}</span>
                  </div>
                  <p className="testimonial-text">"{CONTENT.about.testimonial.text}"</p>
                </div>
              </AnimatedSection>

              <AnimatedSection className="about-stats" delay={300}>
                <div className="stat-block">
                  <span className="stat-number">{CONTENT.about.stats[0].num}</span>
                  <span className="stat-label-about">{CONTENT.about.stats[0].label}</span>
                </div>
                <div className="stat-divider" />
                <div className="stat-block">
                  <span className="stat-number">{CONTENT.about.stats[1].num}</span>
                  <span className="stat-label-about">{CONTENT.about.stats[1].label}</span>
                </div>
                <div className="stat-divider" />
                <div className="stat-block">
                  <span className="stat-number">{CONTENT.about.stats[2].num}</span>
                  <span className="stat-label-about">{CONTENT.about.stats[2].label}</span>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="section section-alt" id="skills" aria-label="Skills">
          <div className="container">
            <div className="skills-wrapper">
              <AnimatedSection className="skills-header">
                <span className="skills-badge">My Expertise</span>
                <h2>A Path of Development &amp; Achievements</h2>
                <p className="skills-description">
                  Technologies and practices I use to ship high-quality products.
                </p>
              </AnimatedSection>

              <div className="skills-grid-modern">
                <AnimatedSection className="skill-card-modern" delay={100}>
                  <h4>Frontend &amp; Mobile</h4>
                  <p>Building responsive interfaces and cross-platform apps.</p>
                  <div className="skill-tags-modern">
                    {CONTENT.skills.frontend.map((s) => renderSkillWithIcon(s))}
                  </div>
                </AnimatedSection>

                <AnimatedSection className="skill-card-modern" delay={200}>
                  <h4>Backend &amp; Security</h4>
                  <p>APIs, secure coding, and deployment practices.</p>
                  <div className="skill-tags-modern">
                    {CONTENT.skills.backend.map((s) => renderSkillWithIcon(s))}
                  </div>
                </AnimatedSection>

                <AnimatedSection className="skill-card-modern" delay={300}>
                  <h4>Product &amp; Collaboration</h4>
                  <p>Version control, agile workflows, and team mentoring.</p>
                  <div className="skill-tags-modern">
                    {CONTENT.skills.product.map((s) => renderSkillWithIcon(s))}
                  </div>
                </AnimatedSection>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="section" id="contact" aria-label="Contact">
          <div className="container contact">
            <AnimatedSection className="contact-left" delay={100}>
              <h2>Contact</h2>
              <p className="muted">Send a message and I'll get back to you soon.</p>

              <div className="contact-cards">
                <div className="contact-card">
                  <div className="contact-label">Email</div>
                  <a className="contact-value" href={`mailto:${CONTENT.contact.email}`}>
                    {CONTENT.contact.email}
                  </a>
                </div>
                <div className="contact-card">
                  <div className="contact-label">Phone</div>
                  <div className="contact-value">{CONTENT.contact.phone}</div>
                </div>
                <div className="contact-card">
                  <div className="contact-label">Location</div>
                  <div className="contact-value">{CONTENT.contact.location}</div>
                </div>
                <div className="contact-card">
                  <div className="contact-label">Links</div>
                  <div className="contact-value links">
                    <a href={CONTENT.contact.github} className="link" target="_blank" rel="noreferrer">
                      GitHub
                    </a>
                    {CONTENT.contact.linkedin && (
                      <a href={CONTENT.contact.linkedin} className="link" target="_blank" rel="noreferrer">
                        LinkedIn
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection className="contact-form-wrapper" delay={200}>
              <form
                className="contact-form"
                action="#"
                method="post"
                aria-label="Contact form"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="form-row">
                  <label>
                    <span className="sr-only">Name</span>
                    <input type="text" name="name" placeholder="Your name" autoComplete="name" required />
                  </label>
                  <label>
                    <span className="sr-only">Email</span>
                    <input type="email" name="email" placeholder="Email address" autoComplete="email" required />
                  </label>
                </div>
                <label>
                  <span className="sr-only">Message</span>
                  <textarea name="message" rows="5" placeholder="What would you like to build?" required />
                </label>
                <button className="btn primary" type="submit">Send message</button>
              </form>
            </AnimatedSection>
          </div>
        </section>
      </main>

      <footer className="footer" role="contentinfo">
        <div className="container footer-inner">
          <div className="muted">
            © <span>{year}</span> {CONTENT.name}
          </div>
          <div className="footer-links">
            <a href="#top" className="link">Back to top</a>
            {CONTENT.contact.privacyLabel && (
              <>
                <span className="dot-sep" aria-hidden="true">•</span>
                <a href={CONTENT.contact.privacyLabel} className="link">Privacy</a>
              </>
            )}
          </div>
        </div>
      </footer>
    </>
  );
}