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

// SEO Component
function SEO({ title, description }) {
  useEffect(() => {
    document.title = title;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    }
  }, [title, description]);
  return null;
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
      featured: true,
    },
    {
      title: 'CycleSync (PCOS Tracker)',
      description:
        'A Flutter wellness app for tracking PCOS symptoms, menstrual cycles, medication, hydration, and mood—built on Supabase with Riverpod state management and a calming feminine UI.',
      tags: ['Flutter', 'Dart', 'Supabase', 'Riverpod', 'Health Tech'],
      liveHref: null,
      codeHref: 'https://github.com/WTiebebedigha22/pcos_tracker',
      featured: true,
    },
    {
      title: 'Eventra',
      description:
        'A Flutter mobile app connecting event planners/vendors with customers—features vendor discovery, in-app chat, booking/scheduling, ratings, and geo-location search, backed by Firebase.',
      tags: ['Flutter', 'Dart', 'Firebase', 'Booking Platform', 'Geo Location'],
      liveHref: null,
      codeHref: 'https://github.com/WTiebebedigha22/Eventra',
      featured: true,
    },
    {
      title: 'Water Quality Prediction',
      description:
        'An ML classification project predicting water potability from chemical/quality indicators (pH, hardness, chloramines, etc.), comparing Logistic Regression, Random Forest, SVM, KNN, and XGBoost; includes a deployed Flask demo.',
      tags: ['Python', 'scikit-learn', 'Flask', 'ML Classification'],
      liveHref: null,
      codeHref: 'https://github.com/WTiebebedigha22/Water-Quality-Prediction-main',
      featured: false,
    },
    {
      title: 'Fraud Detector from Financial Documents',
      description:
        'An LSTM-based fraud detection model for financial documents/transactions.',
      tags: ['Python', 'LSTM', 'Deep Learning', 'Fraud Detection'],
      liveHref: null,
      codeHref: 'https://github.com/WTiebebedigha22/Fraud-Detector-from-finical-documents',
      featured: false,
    },
    {
      title: 'BAABFest',
      description:
        'A website for festival management and event coordination with real-time updates and user engagement features. Built as a contract project for Benin Art & Books Festival.',
      tags: ['React', 'Web Development', 'Event Management'],
      liveHref: null,
      codeHref: 'https://github.com/WTiebebedigha22/BAABFest',
      featured: false,
    },
    {
      title: 'ProbeWork',
      description: 'A React + Vite website.',
      tags: ['React', 'Vite', 'JavaScript', 'CSS'],
      liveHref: 'https://probework.vercel.app',
      codeHref: 'https://github.com/WTiebebedigha22/probework',
      featured: false,
    },
    {
      title: 'BravelionHoldings',
      description:
        'A React + Vite website/landing page for "Bravelion Holdings." Contract project delivering clean, maintainable code.',
      tags: ['React', 'Vite', 'JavaScript', 'CSS'],
      liveHref: 'https://bravelion-holdings.vercel.app',
      codeHref: 'https://github.com/WTiebebedigha22/BravelionHoldings',
      featured: false,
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
    linkedin: 'https://www.linkedin.com/in/ware-tiebebedigha',
    privacyLabel: null,
  },
};

// --- SVG Icon Components ---
const IconComponents = {
  email: () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  ),
  phone: () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  ),
  location: () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  link: () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
    </svg>
  ),
  company: () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 21h18"/>
      <path d="M5 21V7l8-4v18"/>
      <path d="M19 21V11l-6-4"/>
      <path d="M9 9h.01"/>
      <path d="M9 12h.01"/>
      <path d="M9 15h.01"/>
      <path d="M9 18h.01"/>
    </svg>
  ),
  calendar: () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  ),
  check: () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
  frontend: () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="16 18 22 12 16 6"/>
      <polyline points="8 6 2 12 8 18"/>
    </svg>
  ),
  backend: () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
      <ellipse cx="12" cy="5" rx="9" ry="3"/>
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
    </svg>
  ),
  product: () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
};

// --- Enhanced Animation helper component ---
function AnimatedSection({ children, className = '', delay = 0, animation = 'fade-up' }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const timer = setTimeout(() => setIsVisible(true), delay);
          observer.unobserve(entry.target);
          return () => clearTimeout(timer);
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
      className={`animate-on-scroll ${animation} ${isVisible ? 'visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ScrollProgress Component
function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPosition = window.scrollY;
      setProgress((scrollPosition / totalHeight) * 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      className="scroll-progress" 
      style={{ width: `${progress}%` }} 
      role="progressbar" 
      aria-valuenow={progress} 
      aria-valuemin="0" 
      aria-valuemax="100"
      aria-label="Page scroll progress"
    />
  );
}

// BackToTop Component
function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button 
      className={`back-to-top ${isVisible ? 'visible' : ''}`}
      onClick={scrollToTop}
      aria-label="Back to top"
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="18 15 12 9 6 15"/>
      </svg>
    </button>
  );
}

// ProjectCard Component
function ProjectCard({ project, index }) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <AnimatedSection 
      key={project.title} 
      className={`card ${project.featured ? 'card-featured' : ''}`} 
      delay={index * 100}
      animation="fade-up"
    >
      <div 
        className={`card-media ${project.tags[0]?.toLowerCase().replace(/[^a-z]/g, '-') || 'default'}`} 
        aria-hidden="true"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {isHovered && (
          <div className="card-overlay">
            <span className="overlay-text">View Project</span>
          </div>
        )}
      </div>
      <div className="card-content">
        <h3>{project.title}</h3>
        <p className="muted">{project.description}</p>
        <ul className="taglist" aria-label={`Tech stack for ${project.title}`}>
          {project.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="card-actions">
          {project.liveHref && (
            <a 
              className="link" 
              href={project.liveHref} 
              target="_blank" 
              rel="noreferrer"
              aria-label={`${project.title} live demo`}
            >
              Live Demo
            </a>
          )}
          <a 
            className="link" 
            href={project.codeHref} 
            target="_blank" 
            rel="noreferrer"
            aria-label={`${project.title} source code`}
          >
            Source Code
          </a>
        </div>
      </div>
    </AnimatedSection>
  );
}

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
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

  // Scroll spy for active section
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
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
      <span className="chip-modern" key={skill} title={skill}>
        {IconComponent && <span className="chip-icon">{IconComponent()}</span>}
        <span className="chip-text">{skill}</span>
      </span>
    );
  };

  return (
    <>
      <SEO 
        title={`${CONTENT.name} - ${CONTENT.title}`}
        description={CONTENT.heroCopy}
      />
      
      <ScrollProgress />
      <BackToTop />
      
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
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
              <span className="sr-only">{navOpen ? 'Close menu' : 'Open menu'}</span>
            </button>

            <ul id="nav-menu" className="nav-menu" data-visible={navOpen}>
              <li className={activeSection === 'projects' ? 'active' : ''}>
                <NavLink href="#projects">Projects</NavLink>
              </li>
              <li className={activeSection === 'experience' ? 'active' : ''}>
                <NavLink href="#experience">Experience</NavLink>
              </li>
              <li className={activeSection === 'about' ? 'active' : ''}>
                <NavLink href="#about">About</NavLink>
              </li>
              <li className={activeSection === 'skills' ? 'active' : ''}>
                <NavLink href="#skills">Skills</NavLink>
              </li>
              <li className={activeSection === 'contact' ? 'active' : ''}>
                <NavLink href="#contact">Contact</NavLink>
              </li>
            </ul>
          </nav>

          <a className="cta" href="#contact">Let's talk</a>
        </div>
      </header>

      <main id="main">
        {/* Hero Section */}
        <section className="hero" id="top" aria-label="Intro">
          <div className="container hero-grid">
            <AnimatedSection className="hero-copy" delay={100} animation="fade-right">
              <p className="eyebrow">
                <span className="status-dot"></span>
                {CONTENT.eyebrow}
              </p>
              <h1>
                {CONTENT.title}
                <span className="highlight"> &amp; Mobile Developer</span>
              </h1>
              <p className="lede">{CONTENT.heroCopy}</p>

              <div className="hero-actions">
                <a className="btn primary" href="#projects">
                  View projects
                  <svg className="btn-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                  </svg>
                </a>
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

            <AnimatedSection className="hero-visual" delay={300} animation="fade-left">
              <div className="glow" />
              <div className="hero-image-wrapper">
                <img 
                  src={reiImage} 
                  alt="Ware Tiebebedigha - Fullstack Developer" 
                  className="hero-image"
                  loading="eager"
                />
                <div className="image-overlay"></div>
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
            <AnimatedSection className="section-head" animation="fade-up">
              <span className="section-badge">Portfolio</span>
              <h2>Featured Projects</h2>
              <p className="section-sub">
                A selection of work—each designed for clarity, speed, and real-world usefulness.
              </p>
            </AnimatedSection>

            <div className="grid cards">
              {CONTENT.projects.map((project, idx) => (
                <ProjectCard key={project.title} project={project} index={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="section section-alt" id="experience" aria-label="Experience">
          <div className="container">
            <AnimatedSection className="section-head" animation="fade-up">
              <span className="section-badge">Career</span>
              <h2>Professional Experience</h2>
              <p className="section-sub">
                Contract and internship roles building responsive web and cross-platform mobile applications.
              </p>
            </AnimatedSection>

            <div className="experience-list">
              {CONTENT.experience.map((exp, idx) => (
                <AnimatedSection key={exp.role} className="experience-card" delay={idx * 150} animation="fade-up">
                  <div className="exp-header">
                    <div>
                      <h3>{exp.role}</h3>
                      <p className="exp-company">
                        <span className="company-icon">{IconComponents.company()}</span>
                        {exp.company}
                      </p>
                    </div>
                    <span className="exp-period">
                      <span className="period-icon">{IconComponents.calendar()}</span>
                      {exp.period}
                    </span>
                  </div>
                  <ul className="exp-achievements">
                    {exp.achievements.map((item) => (
                      <li key={item}>
                        <span className="achievement-icon">{IconComponents.check()}</span>
                        {item}
                      </li>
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
              <AnimatedSection className="about-header" delay={100} animation="fade-right">
                <span className="about-badge">About Me</span>
                <h2>{CONTENT.about.title}</h2>
                <h3>{CONTENT.about.subtitle}</h3>
                <p className="about-description">{CONTENT.about.description}</p>
                <a className="btn primary" href="#contact">
                  Let's Collaborate
                  <svg className="btn-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                  </svg>
                </a>
              </AnimatedSection>

              <AnimatedSection className="about-testimonial" delay={200} animation="fade-left">
                <div className="testimonial-card">
                  <div className="testimonial-header">
                    <span className="testimonial-name">
                      <span className="avatar">JH</span>
                      {CONTENT.about.testimonial.name}
                    </span>
                    <span className="testimonial-rating">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                      </svg>
                      {CONTENT.about.testimonial.rating}
                    </span>
                  </div>
                  <p className="testimonial-text">"{CONTENT.about.testimonial.text}"</p>
                </div>
              </AnimatedSection>

              <AnimatedSection className="about-stats" delay={300} animation="fade-up">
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
              <AnimatedSection className="skills-header" animation="fade-up">
                <span className="skills-badge">My Expertise</span>
                <h2>A Path of Development &amp; Achievements</h2>
                <p className="skills-description">
                  Technologies and practices I use to ship high-quality products.
                </p>
              </AnimatedSection>

              <div className="skills-grid-modern">
                <AnimatedSection className="skill-card-modern" delay={100} animation="fade-up">
                  <h4>
                    <span className="skill-icon">{IconComponents.frontend()}</span>
                    Frontend &amp; Mobile
                  </h4>
                  <p>Building responsive interfaces and cross-platform apps.</p>
                  <div className="skill-tags-modern">
                    {CONTENT.skills.frontend.map((s) => renderSkillWithIcon(s))}
                  </div>
                </AnimatedSection>

                <AnimatedSection className="skill-card-modern" delay={200} animation="fade-up">
                  <h4>
                    <span className="skill-icon">{IconComponents.backend()}</span>
                    Backend &amp; Security
                  </h4>
                  <p>APIs, secure coding, and deployment practices.</p>
                  <div className="skill-tags-modern">
                    {CONTENT.skills.backend.map((s) => renderSkillWithIcon(s))}
                  </div>
                </AnimatedSection>

                <AnimatedSection className="skill-card-modern" delay={300} animation="fade-up">
                  <h4>
                    <span className="skill-icon">{IconComponents.product()}</span>
                    Product &amp; Collaboration
                  </h4>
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
            <AnimatedSection className="contact-left" delay={100} animation="fade-right">
              <span className="section-badge">Get in Touch</span>
              <h2>Let's Work Together</h2>
              <p className="muted">Send a message and I'll get back to you soon.</p>

              <div className="contact-cards">
                <div className="contact-card">
                  <div className="contact-label">
                    <span className="contact-icon">{IconComponents.email()}</span>
                    Email
                  </div>
                  <a className="contact-value" href={`mailto:${CONTENT.contact.email}`}>
                    {CONTENT.contact.email}
                  </a>
                </div>
                <div className="contact-card">
                  <div className="contact-label">
                    <span className="contact-icon">{IconComponents.phone()}</span>
                    Phone
                  </div>
                  <a className="contact-value" href={`tel:${CONTENT.contact.phone.replace(/[^0-9]/g, '')}`}>
                    {CONTENT.contact.phone}
                  </a>
                </div>
                <div className="contact-card">
                  <div className="contact-label">
                    <span className="contact-icon">{IconComponents.location()}</span>
                    Location
                  </div>
                  <div className="contact-value">{CONTENT.contact.location}</div>
                </div>
                <div className="contact-card">
                  <div className="contact-label">
                    <span className="contact-icon">{IconComponents.link()}</span>
                    Links
                  </div>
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

            <AnimatedSection className="contact-form-wrapper" delay={200} animation="fade-left">
              <form
                className="contact-form"
                action="#"
                method="post"
                aria-label="Contact form"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert('Thank you for your message! I will get back to you soon.');
                  e.target.reset();
                }}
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
                <button className="btn primary" type="submit">
                  Send message
                  <svg className="btn-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                  </svg>
                </button>
              </form>
            </AnimatedSection>
          </div>
        </section>
      </main>

      <footer className="footer" role="contentinfo">
        <div className="container footer-inner">
          <div className="muted">
            © <span>{year}</span> {CONTENT.name}. All rights reserved.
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