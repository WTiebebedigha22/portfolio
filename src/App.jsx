import { useEffect, useState } from 'react';
import reiPortrait from './assets/rei.png';
import './styles.css';
import './profile-updates.css';

const LINKEDIN = 'https://www.linkedin.com/in/ware-tiebebedigha-526883246/';
const GITHUB = 'https://github.com/WTiebebedigha22';
const CPN_CERTIFICATE = 'https://drive.google.com/file/d/1qcUU6nFq1wLWSxlllDzZl4umm0R2PvdZ/view?usp=drive_link';
const categories = ['All work', 'Apps', 'Web', 'Games', 'AI & data'];

const projects = [
  { name: 'Lunora', repo: 'lunora', category: 'Apps', type: 'Health · Mobile app', description: 'A wellness companion that tracks and predicts cycle patterns, with symptom, medication, hydration, sleep, and mood tools.', tech: 'Flutter · Supabase', art: 'cycle', feature: true },
  { name: 'Eventra', repo: 'Eventra', category: 'Apps', type: 'Events · Mobile app', description: 'A Flutter app connecting event planners and vendors with people looking to bring an event to life.', tech: 'Flutter · Firebase', art: 'eventra' },
  { name: 'Euro Rens', repo: 'euro_rens', category: 'Apps', type: 'Vehicle rental · Mobile app', description: 'A Flutter vehicle-rental application with Firebase authentication, vehicle discovery, and booking workflows.', tech: 'Flutter · Firebase', art: 'rents' },
  { name: 'Medster Pharmacy', repo: 'Medster_Pharmacy', category: 'Web', type: 'Health · Web application', description: 'A pharmacy-focused web project, built with JavaScript.', tech: 'JavaScript · Web', art: 'medster' },
  { name: 'Expense Tracker', repo: 'expense_tracker', category: 'Web', type: 'Personal finance · Web app', description: 'A JavaScript project for keeping track of expenses.', tech: 'JavaScript · CSS', art: 'expense' },
  { name: 'BAABFest', repo: 'BAABFest', category: 'Web', type: 'Culture · Festival website', description: 'A digital home for the Benin Art & Books Festival and its community.', tech: 'JavaScript · SCSS', art: 'baab', feature: true },
  { name: 'Bravelion Holdings', repo: 'BravelionHoldings', category: 'Web', type: 'Business · Website', description: 'A client website built with React, focused on a clear and polished online presence.', tech: 'React · Vite', art: 'brave' },
  { name: 'ProbeWork', repo: 'probework', category: 'Web', type: 'Web · React project', description: 'A React and Vite website built as a frontend project.', tech: 'React · Vite', art: 'probe' },
  { name: 'Eventra Web', repo: 'Eventraa', category: 'Web', type: 'Events · Website', description: 'The Eventra webpage project, alongside the mobile application.', tech: 'HTML · CSS', art: 'eventweb' },
  { name: 'Bounce', repo: 'bounce', category: 'Games', type: 'Game · Mobile', description: 'A Flutter recreation of the Nokia classic, with touch controls, platform physics, collectibles, and high scores.', tech: 'Flutter · Flame', art: 'bounce', feature: true },
  { name: 'Pixel Adventure', repo: 'pixel_adventure', category: 'Games', type: 'Game · Platformer', description: 'A Flutter and Flame take on a 2D pixel-art platform game.', tech: 'Flutter · Flame', art: 'pixel' },
  { name: 'Brick Breaker', repo: 'brickbreaker', category: 'Games', type: 'Game · Arcade', description: 'A Dart game project inspired by the classic brick-breaking arcade format.', tech: 'Flutter · Dart', art: 'brick' },
  { name: 'Chat with Rei', repo: 'chat_with_rei', category: 'AI & data', type: 'AI · Chat experience', description: 'A TypeScript project exploring a conversational interface.', tech: 'TypeScript · AI', art: 'rei' },
  { name: 'Gemini AI Chatbot', repo: 'gemini-ai-chatbot', category: 'AI & data', type: 'AI · Chatbot', description: 'A chatbot project built around the Gemini AI ecosystem.', tech: 'TypeScript · Gemini', art: 'gemini' },
  { name: 'Water Quality Prediction', repo: 'Water-Quality-Prediction-main', category: 'AI & data', type: 'Machine learning · Research', description: 'A machine-learning project exploring water-potability prediction from quality indicators.', tech: 'Python · scikit-learn', art: 'water' },
  { name: 'Fraud Detector', repo: 'Fraud-Detector-from-finical-documents', category: 'AI & data', type: 'Machine learning · Research', description: 'An LSTM-based exploration of fraud detection in financial documents and transactions.', tech: 'Python · LSTM', art: 'fraud' },
];

const certifications = [
  { title: 'CPN Certification', issuer: 'CPN', year: '2026', href: CPN_CERTIFICATE, action: 'VIEW CERTIFICATE' },
  { title: 'Scientific Computing with Python', issuer: 'freeCodeCamp', href: 'https://www.freecodecamp.org/certification/rei_zenin/scientific-computing-with-python-v7' },
  { title: 'Data Visualization', issuer: 'freeCodeCamp', href: 'https://www.freecodecamp.org/certification/rei_zenin/data-visualization' },
  { title: 'Responsive Web Design', issuer: 'freeCodeCamp', href: 'https://www.freecodecamp.org/certification/rei_zenin/responsive-web-design' },
  { title: 'JavaScript Algorithms and Data Structures (V8)', issuer: 'freeCodeCamp', href: 'https://www.freecodecamp.org/certification/rei_zenin/javascript-algorithms-and-data-structures-v8' },
  { title: 'Front End Development Libraries', issuer: 'freeCodeCamp', href: 'https://www.freecodecamp.org/certification/rei_zenin/front-end-development-libraries' },
];

const experience = [
  { role: 'Web Developer · Contract', company: 'Bravelion Holdings', date: '2026', detail: 'Designed, developed, and refined corporate websites using React, building responsive interfaces, reusable components, and polished digital experiences aligned with business objectives.' },
  { role: 'Mobile Application Developer · Intern', company: 'NeoCloud', date: '2025', detail: 'Contributed to cross-platform mobile application development using Flutter. Implemented features, integrated backend services, collaborated with design and QA teams, and participated in code reviews and technical problem-solving.' },
  { role: 'Web Developer · Contract', company: 'Benin Art & Books Festival', date: '2023 — 2024', detail: 'Developed responsive festival websites, translated design concepts into functional interfaces, and helped establish accessible and consistent design patterns for the development team.' },
  { role: 'IT Support Intern', company: 'Delta Broadcasting Station, Warri', date: '2023', detail: 'Provided technical support and troubleshooting for IT equipment, assisted with device maintenance and software updates, and contributed to updating and maintaining website content.' },
];

const Arrow = ({ diagonal = false }) => <svg aria-hidden="true" viewBox="0 0 20 20" className="arrow-icon">{diagonal ? <path d="M5 15 15 5M6 5h9v9" /> : <path d="M3 10h13m-5-5 5 5-5 5" />}</svg>;

function ProjectCard({ project, index }) {
  return <article className={`project-card ${project.feature ? 'project-card--feature' : ''}`}>
    <a className={`project-art art--${project.art}`} href={`${GITHUB}/${project.repo}`} target="_blank" rel="noreferrer" aria-label={`View ${project.name} source on GitHub`}>
      <span className="art-kicker">WT / PROJECT {String(index + 1).padStart(2, '0')}</span><span className="art-title">{project.name}</span><span className="art-label">{project.type}</span><span className="art-shape" aria-hidden="true"/><span className="art-go"><Arrow diagonal/></span>
    </a>
    <div className="project-meta"><div className="project-title-row"><h3>{project.name}</h3><span>{project.category}</span></div><p>{project.description}</p><div className="project-bottom"><span>{project.tech}</span><a href={`${GITHUB}/${project.repo}`} target="_blank" rel="noreferrer" aria-label={`${project.name} repository on GitHub`}>VIEW PROJECT <Arrow diagonal/></a></div></div>
  </article>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All work');
  // Keep the first render deterministic so server HTML and hydration match.
  const [theme, setTheme] = useState('light');
  const [heroMode, setHeroMode] = useState(false);
  useEffect(() => {
    const saved = window.localStorage.getItem('portfolio-theme');
    const preferred = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    if (preferred !== theme) setTheme(preferred);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);
  const moveHero = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty('--pointer-x', `${x * 18}px`);
    event.currentTarget.style.setProperty('--pointer-y', `${y * 18}px`);
    event.currentTarget.style.setProperty('--tilt-x', `${y * -5}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${x * 6}deg`);
  };
  const resetHero = (event) => {
    event.currentTarget.style.setProperty('--pointer-x', '0px');
    event.currentTarget.style.setProperty('--pointer-y', '0px');
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  };
  const closeMenu = () => setMenuOpen(false);
  const year = new Date().getFullYear();
  const visibleGroups = activeCategory === 'All work' ? ['Apps', 'Web', 'Games', 'AI & data'] : [activeCategory];

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><div className="header-inner">
      <a className="wordmark" href="#top" onClick={closeMenu} aria-label="Ware Tiebebedigha, home"><span className="wordmark-symbol">W<span>.</span></span><span className="wordmark-name">Ware Tiebebedigha</span></a>
      <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'} <span aria-hidden="true">{menuOpen ? '−' : '+'}</span></button>
      <nav id="primary-nav" className={`primary-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
        <a href="#work" onClick={closeMenu}>Selected work <span>01</span></a><a href="#about" onClick={closeMenu}>About <span>02</span></a><a href="#experience" onClick={closeMenu}>Experience <span>03</span></a><a href="#certifications" onClick={closeMenu}>Certifications <span>04</span></a><button className="theme-toggle" type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}><span aria-hidden="true">{theme === 'light' ? '☾' : '☀'}</span><span className="theme-toggle-label">{theme === 'light' ? 'DARK' : 'LIGHT'}</span></button><a className="nav-social" href="https://www.linkedin.com/in/ware-tiebebedigha-526883246/" target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal/></a>
      </nav>
    </div></header>

    <main id="main">
      <section className="hero page-wrap" id="top" aria-labelledby="hero-title">
        <div className="hero-topline"><span><i className="availability-dot"/> DEVELOPER / CREATIVE THINKER</span><span>PORT HARCOURT, NIGERIA <b>·</b> {year}</span></div>
        <div className={`hero-main ${heroMode ? 'hero-main--playful' : ''}`} onPointerMove={moveHero} onPointerLeave={resetHero}><div className="hero-copy"><p className="hero-hello">Hello, I’m Ware <span>✳</span></p><h1 id="hero-title">I make<br/>digital <em>things</em><br/><span className="hero-stroke">happen.</span></h1><p className="hero-intro">Software developer building thoughtful web and mobile products, from first idea to launch.</p><div className="hero-actions"><a className="hero-cta" href="#work">EXPLORE MY WORK <span>↓</span></a><a className="hero-secondary" href="mailto:wtiebebedigha1@gmail.com">LET’S TALK <Arrow diagonal/></a><button className="hero-interaction" type="button" aria-pressed={heroMode} onClick={() => setHeroMode(!heroMode)}><span aria-hidden="true">{heroMode ? '✦' : '✳'}</span>{heroMode ? 'GOOD ENERGY: ON' : 'ACTIVATE THE VIBE'}</button></div></div><figure className="hero-portrait-wrap"><img className="hero-portrait" src={reiPortrait} alt="Portrait of Ware Tiebebedigha" /><figcaption>WARE TIEBEBEDIGHA <span>·</span> DEVELOPER</figcaption></figure></div><div className="hero-foot"><span>WEB · MOBILE · EXPERIMENTS</span><span>SCROLL A LITTLE <b>↓</b></span></div>
      </section>

      <section className="work-section page-wrap" id="work" aria-labelledby="work-title">
        <div className="section-heading"><div><p className="eyebrow">A SELECTION OF THINGS I’VE MADE <span>✳</span></p><h2 id="work-title">Selected work<span className="heading-period">.</span></h2></div><p className="section-aside">Ideas, experiments, and products<br/>built with purpose and a little play.</p></div>
        <div className="category-bar" role="group" aria-label="Filter projects by category">{categories.map((category) => <button key={category} className={activeCategory === category ? 'category-button is-active' : 'category-button'} type="button" aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>{category}<span>{category === 'All work' ? projects.length : projects.filter((project) => project.category === category).length}</span></button>)}</div>
        <div className="project-groups" aria-live="polite">{visibleGroups.map((group) => { const groupProjects = projects.filter((project) => project.category === group); return <section className="project-group" key={group} aria-labelledby={`group-${group.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`}><div className="project-group-heading"><h3 id={`group-${group.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`}>{group === 'Apps' ? 'Mobile & Applications' : group === 'Web' ? 'Web & Full-Stack' : group === 'Games' ? 'Games & Interactive' : 'AI, Machine Learning & Data'}</h3><span>{String(groupProjects.length).padStart(2, '0')} PROJECTS</span></div><div className="project-grid">{groupProjects.map((project) => <ProjectCard key={project.repo} project={project} index={projects.indexOf(project)}/>)}</div></section>; })}</div><a className="all-work-link" href={`${GITHUB}?tab=repositories`} target="_blank" rel="noreferrer">THERE’S MORE WHERE THAT CAME FROM <Arrow diagonal/></a>
      </section>

      <section className="about-section" id="about" aria-labelledby="about-title"><div className="page-wrap about-layout">
        <div className="about-intro"><p className="eyebrow">A LITTLE ABOUT ME <span>02</span></p><h2 id="about-title">I like making<br/>useful things<br/><em>feel special.</em></h2><p className="about-copy">I’m a software developer driven by the process of turning ideas into practical, well-crafted digital experiences. From responsive web platforms and cross-platform mobile applications to interactive games and machine learning experiments, I enjoy exploring the full spectrum of software development.</p><p className="about-copy">I work across frontend and backend technologies, building with an eye for usability, performance, and maintainability. Whether I’m developing a product from scratch, integrating APIs, designing application architecture, or deploying a solution, I enjoy making technology work for people.</p><a className="text-link" href="https://www.linkedin.com/in/ware-tiebebedigha-526883246/" target="_blank" rel="noreferrer">LET’S CONNECT ON LINKEDIN <Arrow diagonal/></a></div>
        <div className="about-details"><div className="detail-block"><span className="detail-label">THE KIND OF THINGS I BUILD</span><p>Websites & full-stack digital products<br/>Cross-platform mobile applications<br/>Games & interactive experiences<br/>AI, machine learning & data-driven projects<br/>Backend systems & API integrations<br/>Deployment & application infrastructure</p></div><div className="detail-block"><span className="detail-label">TOOLS IN MY EVERYDAY</span><div className="skill-cloud">{['React','JavaScript','TypeScript','Flutter','Dart','Node.js','Firebase','Supabase','Python','HTML','CSS','Git'].map((skill) => <span key={skill}>{skill}</span>)}</div></div><div className="detail-block award-block"><span className="detail-label">A NICE MILESTONE</span><p>Programmer of the Year<br/><strong>Wellspring University · 2025</strong></p><span className="award-star" aria-hidden="true">✳</span></div></div>
      </div></section>

      <section className="experience-section page-wrap" id="experience" aria-labelledby="experience-title"><div className="section-heading experience-heading"><div><p className="eyebrow">GOOD PEOPLE, GOOD WORK <span>03</span></p><h2 id="experience-title">A little history<span className="heading-period">.</span></h2></div><p className="section-aside">Learning by building,<br/>solving real problems, and turning ideas into working digital experiences.</p></div><div className="timeline">{experience.map((item) => <article className="timeline-item" key={item.company}><span className="timeline-date">{item.date}</span><div><h3>{item.role}</h3><p className="timeline-company">{item.company}</p><p className="timeline-detail">{item.detail}</p></div><span className="timeline-mark" aria-hidden="true">↗</span></article>)}</div></section>

      <section className="certifications-section" id="certifications" aria-labelledby="certifications-title"><div className="page-wrap certifications-layout"><div><p className="eyebrow">LEARNING & CREDENTIALS <span>04</span></p><h2 id="certifications-title">Certifications<span className="heading-period">.</span></h2><p className="certifications-intro">Credentials and learning milestones.</p></div><div className="certification-list">{certifications.map((certification) => <article className="certification-card" key={certification.title}><span className="certification-icon" aria-hidden="true">✳</span><div className="certification-copy"><h3>{certification.title}</h3><p>{certification.issuer}{certification.year && <> <span>·</span> {certification.year}</>}</p></div><a href={certification.href} target="_blank" rel="noreferrer">{certification.action || 'VIEW CERTIFICATE'} <Arrow diagonal/></a></article>)}</div></div></section>

      <section className="contact-section" id="contact"><div className="page-wrap contact-inner"><p className="eyebrow">GOT A GOOD ONE? <span>✳</span></p><h2>Let’s make<br/><em>something.</em></h2><div className="contact-bottom"><a className="contact-email" href="mailto:wtiebebedigha1@gmail.com">wtiebebedigha1@gmail.com <Arrow diagonal/></a><p>Open to thoughtful projects<br/>and good conversations.</p></div><div className="contact-socials"><a href="https://www.linkedin.com/in/ware-tiebebedigha-526883246/" target="_blank" rel="noreferrer">LINKEDIN <Arrow diagonal/></a><a href={GITHUB} target="_blank" rel="noreferrer">GITHUB <Arrow diagonal/></a><a href="mailto:wtiebebedigha1@gmail.com">EMAIL <Arrow diagonal/></a></div></div></section>
    </main>
    <footer className="site-footer page-wrap"><a className="footer-mark" href="#top">W<span>.</span></a><span>MADE WITH CURIOSITY & CARE</span><span>© {year} WARE TIEBEBEDIGHA</span><a href="#top">BACK TO TOP ↑</a></footer>
  </>;
}
