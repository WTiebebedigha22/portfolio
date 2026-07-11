import { useEffect, useMemo, useState } from 'react'
import './styles.css'

function NavLink({ href, children }) {
  return (
    <a href={href} onClick={() => window.dispatchEvent(new CustomEvent('nav:link-click'))}>
      {children}
    </a>
  )
}

const CONTENT = {

  name: 'Ware Tiebebedigha',
  eyebrow: 'Fullstack Game Developer / Mobile Application Developer',
  heroHighlight: 'Mobile Application Developer',
  heroCopy:
    'Building mobile experiences with modern technologies. Focused on creating elegant solutions to complex problems.',
  stats: [
    { num: '2+', label: 'Years building' },
    { num: '5+', label: 'Projects shipped' },
    { num: 'A11y', label: 'UX with accessibility' },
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
        'A website for festival management and event coordination with real-time updates and user engagement features.',
      tags: ['React', 'Web Development', 'Event Management'],
      liveHref: null,
      codeHref: 'https://github.com/WTiebebedigha22/BAABFest',
    },
    {
      title: 'ProbeWork',
      description:
        'A React + Vite website.',
      tags: ['React', 'Vite', 'JavaScript', 'CSS'],
      liveHref: 'https://probework.vercel.app',
      codeHref: 'https://github.com/WTiebebedigha22/probework',
    },
    {
      title: 'BravelionHoldings',
      description:
        'A React + Vite website/landing page for “Bravelion Holdings.”',
      tags: ['React', 'Vite', 'JavaScript', 'CSS'],
      liveHref: 'https://bravelion-holdings.vercel.app',
      codeHref: 'https://github.com/WTiebebedigha22/BravelionHoldings',
    },
  ],
  about: {
    paragraphs: [
      'Ware Tiebebedigha is a Fullstack Game Developer with a strong focus on mobile applications and interactive user experiences.',
      'Currently learning Java, C#, React, Node.js, and MongoDB—working toward finishing his first 2D game. Fun fact: skilled artist and ambidextrous.',
    ],
    points: [
      { icon: '⚡', title: 'Mobile-first mindset', text: 'Building interfaces and experiences designed for real devices.' },
      { icon: '🧠', title: 'Fullstack curiosity', text: 'From UI to APIs—preferring end-to-end understanding.' },
      { icon: '🎮', title: 'Game development drive', text: 'Turning ideas into playable, interactive systems.' },
    ],
    quickFacts: {
      location: 'Abuja, Nigeria',
      focus: 'Mobile & fullstack/game development',
      availability: 'GitHub status: I may be slow to respond',
    },
  },
  skills: {
    frontend: ['React', 'Next.js', 'TypeScript', 'TailwindCSS', 'Redux', 'Bootstrap'],
    backend: ['Node.js', 'Express', 'Python', 'Django', 'MongoDB'],
    product: ['VS Code', 'Postman', 'Figma', 'GitHub', 'Vercel', 'Docker', 'CI/CD', 'Git', 'Linux'],
  },
  contact: {
    email: 'wtiebebedigha1@gmail.com',
    location: 'Abuja, Nigeria',
    github: 'https://github.com/WTiebebedigha22',
    linkedin: null,
    privacyLabel: null,
  },
}

export default function App() {
  const [navOpen, setNavOpen] = useState(false)
  const year = useMemo(() => new Date().getFullYear(), [])

  useEffect(() => {
    const onLinkClick = () => setNavOpen(false)
    window.addEventListener('nav:link-click', onLinkClick)
    return () => window.removeEventListener('nav:link-click', onLinkClick)
  }, [])

  useEffect(() => {
    const onDocClick = (e) => {
      const target = e.target
      const toggle = document.querySelector('.nav-toggle')
      const menu = document.getElementById('nav-menu')
      if (!toggle || !menu) return
      if (target instanceof Element && (toggle.contains(target) || menu.contains(target))) return
      setNavOpen(false)
    }
    document.addEventListener('click', onDocClick)
    return () => document.removeEventListener('click', onDocClick)
  }, [])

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
              <li>
                <NavLink href="#projects">Projects</NavLink>
              </li>
              <li>
                <NavLink href="#about">About</NavLink>
              </li>
              <li>
                <NavLink href="#skills">Skills</NavLink>
              </li>
              <li>
                <NavLink href="#contact">Contact</NavLink>
              </li>
            </ul>
          </nav>

          <a className="cta" href="#contact">
            Let’s talk
          </a>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-label="Intro">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">{CONTENT.eyebrow}</p>
              <h1>
                Crafting fast, elegant interfaces
                <span className="highlight"> {CONTENT.heroHighlight}.</span>
              </h1>
              <p className="lede">{CONTENT.heroCopy}</p>


              <div className="hero-actions">
                <a className="btn primary" href="#projects">
                  View projects
                </a>
                <a className="btn ghost" href="#about">
                  About me
                </a>
              </div>

              <div className="hero-stats" role="list" aria-label="Highlights">
                <div className="stat" role="listitem">
                  <div className="stat-num">3+</div>
                  <div className="stat-label">Years coding</div>
                </div>
                <div className="stat" role="listitem">
                  <div className="stat-num">10+</div>
                  <div className="stat-label">Shipped features</div>
                </div>
                <div className="stat" role="listitem">
                  <div className="stat-num">A11y</div>
                  <div className="stat-label">First-class UX</div>
                </div>
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="glow" />
              <div className="glass-card">
                <div className="card-top">
                  <div className="dot dot--red" />
                  <div className="dot dot--yellow" />
                  <div className="dot dot--green" />
                </div>
                <div className="card-body">
                  <div className="mini-row">
                    <div className="mini-pill" />
                    <div className="mini-pill mini-pill--wide" />
                  </div>
                  <div className="mini-block" />
                  <div className="mini-block mini-block--sm" />
                  <div className="mini-grid">
                    <div className="mini-tile" />
                    <div className="mini-tile" />
                    <div className="mini-tile" />
                    <div className="mini-tile" />
                  </div>
                </div>
              </div>

              <div className="floating">
                <span className="float-label">Polished UI</span>
                <span className="float-label">Fast builds</span>
                <span className="float-label">Clean architecture</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="projects" aria-label="Projects">
          <div className="container">
            <div className="section-head">
              <h2>Projects</h2>
              <p className="section-sub">
                A selection of work—each designed for clarity, speed, and real-world usefulness.
              </p>
            </div>

            <div className="grid cards">
              {CONTENT.projects.map((p, idx) => {
                const mediaClass = idx === 1 ? 'card-media card-media--alt' : idx === 2 ? 'card-media card-media--third' : 'card-media'
                return (
                  <article className="card" key={p.title}>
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
                  </article>
                )
              })}
            </div>

          </div>
        </section>

        <section className="section section-alt" id="about" aria-label="About">
          <div className="container about">
            <div className="about-copy">
              <h2>About</h2>
              {CONTENT.about.paragraphs.map((text) => (
                <p className="muted" key={text}>
                  {text}
                </p>
              ))}

              <div className="about-points" role="list">
                {CONTENT.about.points.map((pt) => (
                  <div className="point" role="listitem" key={pt.title}>
                    <div className="point-icon" aria-hidden="true">
                      {pt.icon}
                    </div>
                    <div>
                      <div className="point-title">{pt.title}</div>
                      <div className="point-text">{pt.text}</div>
                    </div>
                  </div>
                ))}
              </div>

            </div>

            <aside className="about-panel" aria-label="Quick facts">
              <div className="panel-inner">
                <h3>Quick facts</h3>
                <div className="kv">
                  <div className="k">Location</div>
                  <div className="v">{CONTENT.about.quickFacts.location}</div>
                </div>
                <div className="kv">
                  <div className="k">Focus</div>
                  <div className="v">{CONTENT.about.quickFacts.focus}</div>
                </div>
                <div className="kv">
                  <div className="k">Availability</div>
                  <div className="v">{CONTENT.about.quickFacts.availability}</div>
                </div>
                <a className="btn small primary" href="#contact">
                  Contact
                </a>
                <p className="panel-note">Feel free to reach out—let’s build something great.</p>

              </div>
            </aside>
          </div>
        </section>

        <section className="section" id="skills" aria-label="Skills">
          <div className="container">
            <div className="section-head">
              <h2>Skills</h2>
              <p className="section-sub">Tools I use to ship high-quality products.</p>
            </div>

            <div className="grid skill-grid">
              <div className="skill">
                <div className="skill-title">Frontend</div>
                <div className="skill-desc muted">Modern UI engineering and component-focused development.</div>
                <div className="skill-tags">
                  {CONTENT.skills.frontend.map((s) => (
                    <span className="chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="skill">
                <div className="skill-title">Backend & APIs</div>
                <div className="skill-desc muted">Building APIs, data flows, and backend services.</div>
                <div className="skill-tags">
                  {CONTENT.skills.backend.map((s) => (
                    <span className="chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="skill">
                <div className="skill-title">Product craft</div>
                <div className="skill-desc muted">Tooling and workflows that help ship reliably.</div>
                <div className="skill-tags">
                  {CONTENT.skills.product.map((s) => (
                    <span className="chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </section>

        <section className="section section-alt" id="contact" aria-label="Contact">
          <div className="container contact">
            <div className="contact-left">
              <h2>Contact</h2>
              <p className="muted">Send a message and I’ll get back to you soon.</p>

              <div className="contact-cards">
                <div className="contact-card">
                  <div className="contact-label">Email</div>
                  <a className="contact-value" href={`mailto:${CONTENT.contact.email}`}>
                    {CONTENT.contact.email}
                  </a>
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
                    {CONTENT.contact.linkedin ? (
                      <a href={CONTENT.contact.linkedin} className="link" target="_blank" rel="noreferrer">
                        LinkedIn
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>

            </div>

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
                  <input
                    type="email"
                    name="email"
                    placeholder="Email address"
                    autoComplete="email"
                    required
                  />
                </label>
              </div>
              <label>
                <span className="sr-only">Message</span>
                <textarea name="message" rows="5" placeholder="What would you like to build?" required />
              </label>
              <button className="btn primary" type="submit">
                Send message
              </button>
              <p className="form-note muted">This is a static template—hook it to your backend or a form service.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer" role="contentinfo">
        <div className="container footer-inner">
          <div className="muted">
            © <span>{year}</span> {CONTENT.name}
          </div>
          <div className="footer-links">
            <a href="#top" className="link">
              Back to top
            </a>
            {CONTENT.contact.privacyLabel ? (
              <>
                <span className="dot-sep" aria-hidden="true">
                  •
                </span>
                <a href={CONTENT.contact.privacyLabel} className="link">
                  Privacy
                </a>
              </>
            ) : null}
          </div>
        </div>
      </footer>

    </>
  )
}

