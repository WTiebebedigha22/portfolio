import { useState } from 'react';
import './styles.css';

const LINKEDIN = 'https://www.linkedin.com/in/ware-tiebebedigha-526883246/';
const GITHUB = 'https://github.com/WTiebebedigha22';

const projects = [
  {
    number: '01',
    name: 'CycleSync',
    kind: 'Health & wellness · Mobile app',
    description: 'A thoughtful companion for navigating PCOS, with cycle and symptom tracking, medication reminders, hydration, and mood check-ins.',
    stack: ['Flutter', 'Supabase', 'Riverpod'],
    href: 'https://github.com/WTiebebedigha22/pcos_tracker',
    art: 'cyclesync',
    mark: 'cycle / sync',
    featured: true,
  },
  {
    number: '02',
    name: 'Eventra',
    kind: 'Events · Marketplace',
    description: 'Bringing event planners, vendors, and customers together with discovery, bookings, chat, and location-aware search.',
    stack: ['Flutter', 'Firebase', 'Dart'],
    href: 'https://github.com/WTiebebedigha22/Eventra',
    art: 'eventra',
    mark: 'make it happen',
  },
  {
    number: '03',
    name: 'Bounce',
    kind: 'Game development · Mobile',
    description: 'A playful Flutter take on a Nokia classic, with touch controls, platform-hopping physics, collectible stars, and high scores.',
    stack: ['Flutter', 'Dart', 'Game dev'],
    href: 'https://github.com/WTiebebedigha22/bounce',
    art: 'bounce',
    mark: 'BOUNCE!',
  },
  {
    number: '04',
    name: 'BAABFest',
    kind: 'Culture · Festival website',
    description: 'A digital home for the Benin Art & Books Festival, built to support festival coordination and keep its community in the loop.',
    stack: ['React', 'JavaScript', 'CSS'],
    href: 'https://github.com/WTiebebedigha22/BAABFest',
    art: 'baabfest',
    mark: 'ART / BOOKS / BENIN',
  },
];

const experience = [
  { role: 'Web Developer · Contract', company: 'Bravelion Holdings', date: 'Feb 2026 — Jul 2026', detail: 'Built and refined client-facing React websites, translating requirements into reusable components and polished, responsive experiences.' },
  { role: 'Mobile Application Developer · Intern', company: 'NeoCloud', date: 'May 2025 — Oct 2025', detail: 'Contributed cross-platform Flutter features, collaborated with design and QA, and supported teammates through code reviews and mentoring.' },
  { role: 'Web Developer · Contract', company: 'Benin Art & Books Festival', date: 'Sep 2023 — Sep 2024', detail: 'Created responsive festival websites and helped establish accessible, consistent design patterns for the development team.' },
];

const Arrow = ({ diagonal = false }) => (
  <svg aria-hidden="true" viewBox="0 0 20 20" className="arrow-icon">
    {diagonal ? <path d="M5 15 15 5M6 5h9v9" /> : <path d="M3 10h13m-5-5 5 5-5 5" />}
  </svg>
);

function ProjectCard({ project }) {
  return (
    <article className={`project-card ${project.featured ? 'project-card--featured' : ''}`}>
      <a className={`project-art project-art--${project.art}`} href={project.href} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}>
        <span className="art-index">WORK / {project.number}</span>
        <span className="art-wordmark">{project.mark}</span>
        <span className="art-caption">SELECTED PROJECT</span>
        {project.art === 'cyclesync' && <span className="art-orbit" aria-hidden="true"><i /><i /><i /></span>}
        {project.art === 'eventra' && <span className="art-ticket" aria-hidden="true">YOUR<br />NEXT<br />STORY <b>↗</b></span>}
        {project.art === 'bounce' && <span className="art-balls" aria-hidden="true"><i /><i /><i /></span>}
        {project.art === 'baabfest' && <span className="art-sun" aria-hidden="true" />}
        <span className="art-open"><Arrow diagonal /></span>
      </a>
      <div className="project-info">
        <div className="project-title-line"><span className="project-number">{project.number}</span><h3>{project.name}</h3></div>
        <p className="project-kind">{project.kind}</p>
        <p className="project-description">{project.description}</p>
        <ul className="tag-list" aria-label={`${project.name} technologies`}>{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
    </article>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const year = new Date().getFullYear();

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#top" onClick={closeMenu} aria-label="Ware Tiebebedigha, home"><span className="wordmark-symbol">W<span>.</span></span><span className="wordmark-name">Ware Tiebebedigha</span></a>
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}<span aria-hidden="true">{menuOpen ? '−' : '+'}</span></button>
          <nav id="primary-nav" className={`primary-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            <a href="#work" onClick={closeMenu}>Work <span>01</span></a>
            <a href="#about" onClick={closeMenu}>About <span>02</span></a>
            <a href="#contact" onClick={closeMenu}>Contact <span>03</span></a>
            <a className="nav-social" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero page-wrap" id="top" aria-labelledby="hero-title">
          <div className="hero-meta"><span><i className="availability-dot" /> INDEPENDENT DEVELOPER</span><span>PORT HARCOURT, NIGERIA <b>·</b> {year}</span></div>
          <h1 id="hero-title">Making digital<br />things <span className="hero-italic">feel</span> <span className="hero-outline">human.</span></h1>
          <div className="hero-bottom">
            <p className="hero-intro">I’m Ware — a fullstack and mobile developer turning good ideas into thoughtful, useful digital experiences.</p>
            <a className="text-link hero-link" href="#work">SCROLL TO EXPLORE <span className="down-arrow">↓</span></a>
          </div>
          <div className="hero-graphic" aria-hidden="true"><span className="graphic-cross">✳</span><span className="graphic-note">CURIOUS BY<br />NATURE.</span><span className="graphic-ring" /></div>
        </section>

        <section className="work-section page-wrap" id="work" aria-labelledby="work-title">
          <div className="section-heading"><div><p className="eyebrow">A FEW THINGS I’VE MADE <span>✳</span></p><h2 id="work-title">Selected work<span className="heading-period">.</span></h2></div><p className="section-aside">A mix of products, experiments<br />and ideas made real.</p></div>
          <div className="project-grid">{projects.map((project) => <ProjectCard key={project.number} project={project} />)}</div>
          <a className="all-work-link" href={`${GITHUB}?tab=repositories`} target="_blank" rel="noreferrer">MORE ON GITHUB <Arrow diagonal /></a>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="page-wrap about-layout">
            <div className="about-intro"><p className="eyebrow">A LITTLE ABOUT ME <span>02</span></p><h2 id="about-title">Good work starts<br />with <span>good questions.</span></h2><p className="about-copy">I’m a developer who cares about the details: how something works, how it feels, and whether it genuinely helps the person using it. I move between web and mobile, bringing curiosity and care to every part of the build.</p><a className="text-link" href={LINKEDIN} target="_blank" rel="noreferrer">MORE ABOUT ME ON LINKEDIN <Arrow diagonal /></a></div>
            <div className="about-details"><div className="detail-block"><span className="detail-label">WHAT I DO</span><p>Web development<br />Mobile applications<br />Product-minded problem solving</p></div><div className="detail-block"><span className="detail-label">WHAT I WORK WITH</span><div className="skill-cloud"><span>React</span><span>JavaScript</span><span>Flutter</span><span>Dart</span><span>Firebase</span><span>Supabase</span><span>CSS</span><span>Git</span></div></div><div className="detail-block"><span className="detail-label">A NICE MILESTONE</span><p>Programmer of the Year<br />Wellspring University · 2025</p></div></div>
          </div>
        </section>

        <section className="experience-section page-wrap" aria-labelledby="experience-title"><div className="section-heading experience-heading"><div><p className="eyebrow">WHERE I’VE BEEN <span>03</span></p><h2 id="experience-title">The experience<span className="heading-period">.</span></h2></div><p className="section-aside">Learning by building,<br />with good people.</p></div><div className="timeline">{experience.map((item) => <article className="timeline-item" key={item.company}><span className="timeline-date">{item.date}</span><div><h3>{item.role}</h3><p className="timeline-company">{item.company}</p><p className="timeline-detail">{item.detail}</p></div><span className="timeline-mark" aria-hidden="true">↗</span></article>)}</div></section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title"><div className="page-wrap contact-inner"><p className="eyebrow">HAVE SOMETHING IN MIND? <span>✳</span></p><h2 id="contact-title">Let’s make<br />it <span>matter.</span></h2><div className="contact-bottom"><a className="contact-email" href="mailto:wtiebebedigha1@gmail.com">wtiebebedigha1@gmail.com <Arrow diagonal /></a><p>Open to thoughtful projects<br />and good conversations.</p></div><div className="contact-socials"><a href={LINKEDIN} target="_blank" rel="noreferrer">LINKEDIN <Arrow diagonal /></a><a href={GITHUB} target="_blank" rel="noreferrer">GITHUB <Arrow diagonal /></a><a href="mailto:wtiebebedigha1@gmail.com">EMAIL <Arrow diagonal /></a></div></div></section>
      </main>
      <footer className="site-footer page-wrap"><a className="footer-mark" href="#top">W<span>.</span></a><span>DESIGNED & BUILT WITH CARE</span><span>© {year} WARE TIEBEBEDIGHA</span><a href="#top">BACK TO TOP ↑</a></footer>
    </>
  );
}
