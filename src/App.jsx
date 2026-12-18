import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowDownToLine, ArrowRight, ArrowUpRight, Braces, Code2, GitBranch, UserRound, Mail, Menu, X } from 'lucide-react';
import Orb from './portfolio/Orb';
import { projects, roles } from './portfolio/work';
import ContactPanel from './portfolio/ContactPanel';

const resume = import.meta.env.BASE_URL + 'kuldeep-singh-resume.pdf';
const github = 'https://github.com/kuldeepzack';
const linkedin = 'https://www.linkedin.com/in/kuldeep-singh-690b3919a';
const sections = [['work', 'Work'], ['about', 'About'], ['resume', 'Résumé'], ['contact', 'Contact']];
const filters = ['All', 'Platforms', 'Commerce & ops'];
const stack = ['React', 'Next.js', 'TypeScript', 'React Native', 'Node.js', 'Redux Toolkit', 'Zustand', 'REST APIs'];

function ResumeLink({ primary = false }) {
  return <a className={`button ${primary ? 'primary' : 'secondary'}`} href={resume} download="Kuldeep-Singh-Resume.pdf"><ArrowDownToLine size={17} aria-hidden="true" /> Download résumé</a>;
}

function Heading({ number, label, title, lead }) {
  return <div className="section-heading" data-reveal><div className="eyebrow"><span>{number}</span> / {label}</div><h2>{title}</h2>{lead && <p>{lead}</p>}</div>;
}

function Blueprint({ type }) {
  return <div className={`blueprint ${type}`} aria-hidden="true">
    <div className="blue-window"><div className="blue-top"><i /><i /><i /><span>INTERFACE STUDY</span></div>
      <div className="blue-body"><div className="blue-sidebar">{[0,1,2,3,4].map(i => <i key={i} />)}</div>
        <div className="blue-content">
          {type === 'map' ? <svg viewBox="0 0 240 95" className="map-graphic" fill="none"><path d="M0 21H240M0 46H240M0 70H240M25 0v95m39-95v95m39-95v95m39-95v95m39-95v95m39-95v95" stroke="currentColor" opacity=".24"/><path d="M23 75 69 55 98 65 137 25 181 46 222 17" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4"/><circle cx="137" cy="25" r="5" fill="currentColor"/><circle cx="69" cy="55" r="4" fill="currentColor"/><circle cx="222" cy="17" r="5" fill="currentColor"/></svg> : type === 'store' ? <div className="mini-products">{[1,2,3].map(i => <i key={i}><b /><em /><small /></i>)}</div> : type === 'schedule' ? <div className="mini-schedule">{Array.from({length: 25}, (_,i) => <i key={i} className={i % 4 === 0 || i % 9 === 0 ? 'lit' : ''} />)}</div> : <div className="mini-bars">{[21,60,36,75,49,85,65,91,55,80].map((x,i) => <i key={i} style={{'--height': `${x}%`}} />)}</div>}
        </div>
      </div>
    </div>
    <div className="blue-label"><Braces size={15} /> <span>ABSTRACT PROJECT VIEW</span></div>
  </div>;
}

function Project({ info }) {
  return <article className="project">
    <Blueprint type={info.visual} />
    <div className="project-body">
      <div className="project-meta"><span>{info.type}</span><span>/{info.id}</span></div>
      <h3>{info.title}</h3>
      <p>{info.summary}</p>
      <ul className="tags" aria-label="Highlights">{info.tags.map(t => <li key={t}>{t}</li>)}</ul>
      <details><summary>What I built <ArrowRight size={15} aria-hidden="true" /></summary><ul className="project-facts">{info.bullets.map(t => <li key={t}>{t}</li>)}</ul></details>
    </div>
  </article>;
}

function Work() {
  const [filter, setFilter] = useState('All');
  const [allShown, setAllShown] = useState(false);
  const matches = filter === 'All' ? projects : projects.filter(p => p.category === filter);
  const current = filter === 'All' && !allShown ? matches.slice(0, 4) : matches;
  return <section className="shell section" id="work" aria-label="Selected work">
    <Heading number="01" label="Selected work" title="From brief to build." lead="A look at the interfaces and workflows I’ve built across SaaS, commerce and field operations." />
    <div className="filters" aria-label="Filter projects">{filters.map(f => <button type="button" key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}</div>
    <div className="projects">{current.map(p => <Project key={p.id} info={p} />)}</div>
    {filter === 'All' && <button className="button secondary show-projects" type="button" onClick={() => setAllShown(v => !v)}>{allShown ? 'Show fewer projects' : 'Show all projects'} <ArrowDown size={16} aria-hidden="true" /></button>}
  </section>;
}

function App() {
  const [menu, setMenu] = useState(false);
  const progress = useRef(null);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const elements = [...document.querySelectorAll('[data-reveal]')];
    const obs = new IntersectionObserver(entries => entries.forEach(({isIntersecting, target}) => {
      if (isIntersecting) { target.classList.remove('reveal-ready'); target.classList.add('reveal-in'); obs.unobserve(target); }
    }), { threshold: .13 });
    if (!motion.matches) elements.forEach(el => { el.classList.add('reveal-ready'); obs.observe(el); });
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        if (progress.current) progress.current.style.transform = `scaleX(${window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight)})`;
        frame = 0;
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    const path = window.location.pathname.replace(/^\/+|\/+$/g, '');
    const sectionsByPath = { dashboard: 'home', service: 'work', services: 'work', projects: 'work', '': 'home', work: 'work', about: 'about', resume: 'resume', contact: 'contact', home: 'home' };
    const anchor = window.location.hash.slice(1);
    const entry = (anchor ? sectionsByPath[anchor] || anchor : sectionsByPath[path]);
    const entryFrame = entry && entry !== 'home' ? requestAnimationFrame(() => document.getElementById(entry)?.scrollIntoView({ behavior: 'instant' })) : 0;
    return () => {
      obs.disconnect();
      elements.forEach(el => el.classList.remove('reveal-ready'));
      cancelAnimationFrame(frame); cancelAnimationFrame(entryFrame);
      window.removeEventListener('scroll', update);
    };
  }, []);
  const navKey = e => { if (e.key === 'Escape' && menu) { setMenu(false); document.getElementById('menu-toggle')?.focus(); } };
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="site-header" onKeyDown={navKey}>
      <div className="scroll-progress" ref={progress} aria-hidden="true" />
      <div className="shell nav-inner">
        <a className="brand" href="#home" aria-label="Kuldeep Singh, home" onClick={() => setMenu(false)}><span>KS</span><b>Kuldeep Singh</b></a>
        <nav className={menu ? 'nav-links open' : 'nav-links'} id="site-nav" aria-label="Main navigation">{sections.map(([id, title]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{title}</a>)}</nav>
        <a href="#contact" className="nav-cta">Let’s talk <ArrowUpRight size={15} aria-hidden="true" /></a>
        <button id="menu-toggle" className="menu-toggle" type="button" aria-controls="site-nav" aria-expanded={menu} aria-label={menu ? 'Close navigation' : 'Open navigation'} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      </div>
    </header>
    <main id="main">
      <section id="home" className="hero shell" aria-labelledby="hero-title">
        <div className="hero-content">
          <div className="eyebrow hero-kicker"><i /> KULDEEP SINGH <span className="divider">/</span> FRONTEND ENGINEER</div>
          <h1 id="hero-title"><span>I build interfaces</span><em>that feel fast<span>.</span></em></h1>
          <p>React and Next.js developer working on SaaS dashboards, marketplaces and web products. I care about what happens between a click and the result.</p>
          <div className="hero-actions"><a className="button primary" href="#work">Explore my work <ArrowUpRight size={17} aria-hidden="true" /></a><ResumeLink /></div>
          <div className="hero-social"><a href={github}><GitBranch size={17} aria-hidden="true" /> GitHub</a><a href={linkedin}><UserRound size={17} aria-hidden="true" /> LinkedIn</a><span><i /> NOIDA, INDIA</span></div>
        </div>
        <Orb />
        <div className="hero-bottom"><a href="#work"><ArrowDown size={15} aria-hidden="true" /> SCROLL TO EXPLORE</a><span>DESIGN-MINDED ENGINEERING</span></div>
      </section>
      <div className="stack-band"><div className="shell"><p><Code2 size={16} aria-hidden="true" /> IN MY TOOLKIT</p><ul>{stack.map(t => <li key={t}>{t}</li>)}</ul></div></div>
      <Work />
      <section className="about-shell" id="about" aria-label="About">
        <div className="shell section about-grid">
          <div><Heading number="02" label="About" title="Design-minded. Performance-first." /><p className="about-text">I’m Kuldeep, a frontend developer with 3.7 years of experience. I like turning complex workflows into interfaces that are easier to use and easier to maintain.</p><p className="about-text">My work spans reusable React components, dashboard performance, payments, APIs and admin tools. I build for touch screens, keyboards and people using slower devices.</p></div>
          <div className="about-cards" data-reveal><div><span>01 / ENGINEERING</span><h3>Build for change.</h3><p>Reusable components, well-scoped state and predictable API boundaries.</p></div><div><span>02 / EXPERIENCE</span><h3>Make it feel quick.</h3><p>Responsive feedback, smaller rendering workloads and motion with a purpose.</p></div></div>
        </div>
      </section>
      <section id="resume" className="shell section career" aria-label="Career">
        <div className="career-header"><Heading number="03" label="Résumé" title="Where I’ve worked." /><ResumeLink /></div>
        <div className="timeline">{roles.map(r => <article key={r.company} data-reveal><div className="timeline-date">{r.dates}</div><div><h3>{r.title}</h3><span>{r.company}</span><p>{r.detail}</p>{r.tags.length > 0 && <ul className="tags">{r.tags.map(t => <li key={t}>{t}</li>)}</ul>}</div></article>)}</div>
      </section>
      <section id="contact" className="contact-shell" aria-label="Contact">
        <div className="shell section contact-grid">
          <div><Heading number="04" label="Contact" title="Let’s build something." lead="Have a web product, a dashboard or a storefront in mind? Tell me what you’re working on." /><a className="contact-email" href="mailto:kuldeepzack24@gmail.com"><Mail size={18} aria-hidden="true" /> kuldeepzack24@gmail.com <ArrowUpRight size={15} aria-hidden="true" /></a></div>
          <ContactPanel />
        </div>
      </section>
    </main>
    <footer className="footer shell"><span>© {new Date().getFullYear()} Kuldeep Singh</span><a href="#home">BACK TO TOP <ArrowUpRight size={15} aria-hidden="true" /></a></footer>
  </>;
}

export default App;
