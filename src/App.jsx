import React, { useEffect, useState } from "react";
import {
  ArrowUpRight, Github, Linkedin, Mail, Phone, MapPin, Menu, X,
  Download, ExternalLink, Code2, Database, Server, Layers3, Trophy,
  GraduationCap, Award, ChevronRight
} from "lucide-react";

const projects = [
  {
    number: "01",
    title: "TicketFlow",
    subtitle: "Ticket Booking & Management System",
    description:
      "A MERN-based ticket management platform for limited availability, bookings, cancellations and pending requests, with automatic queue allocation.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    type: "Full Stack",
    github: "#"
  },
  {
    number: "02",
    title: "ReachInbox",
    subtitle: "Email Scheduler",
    description:
      "A full-stack bulk email scheduling application with Gmail OAuth, recipient CSV/TXT uploads and background scheduling using Redis and BullMQ.",
    stack: ["React.js", "TypeScript", "Node.js", "Express.js", "MySQL", "Redis", "BullMQ"],
    type: "Full Stack",
    github: "#"
  },
  {
    number: "03",
    title: "Student Management System",
    subtitle: "MERN CRUD Dashboard",
    description:
      "A React dashboard backed by REST APIs for creating, retrieving, updating and deleting student records, with MongoDB persistence and Postman API testing.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Postman"],
    type: "MERN",
    github: "#"
  }
];

const skills = [
  { icon: Code2, title: "Languages", text: "C++, JavaScript, SQL" },
  { icon: Layers3, title: "Frontend", text: "HTML, CSS, React.js" },
  { icon: Server, title: "Backend", text: "Node.js, Express.js" },
  { icon: Database, title: "Database", text: "MongoDB, MySQL" }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="app">
      <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
        <button className="brand" onClick={() => go("home")}>
          <span className="brand-mark">AP</span>
          <span>Abhishek<span className="accent">.</span></span>
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {["home", "about", "skills", "projects", "education", "contact"].map((id) => (
            <button key={id} onClick={() => go(id)}>{id[0].toUpperCase() + id.slice(1)}</button>
          ))}
          <a
  className="nav-resume"
  href="https://drive.google.com/uc?export=download&id=1tlp9UXVQkQzPvxp-vaG90W2DC2MLz6Di"
>
  <Download size={16} />
  Download Resume
</a>
        </div>

        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      <main>
        <section id="home" className="hero section">
          <div className="hero-glow glow-one"></div>
          <div className="hero-glow glow-two"></div>
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow"><span className="pulse"></span> Available for Software Developer opportunities</div>
              <p className="hello">Hello, I'm</p>
              <h1>Abhishek <span>Patel</span></h1>
              <h2>Computer Science Engineer <b>·</b> MERN Stack Developer</h2>
              <p className="hero-text">
                I build practical, scalable web applications with clean interfaces,
                REST APIs and modern full-stack technologies.
              </p>
              <div className="hero-actions">
                <button className="primary-btn" onClick={() => go("projects")}>
                  View My Work <ArrowUpRight size={18} />
                </button>
                <button className="ghost-btn" onClick={() => go("contact")}>
                  Let's Connect <Mail size={17} />
                </button>
              </div>
              <div className="quick-links">
                <a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
                <a href="https://linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
                 <a href="https://leetcode.com/u/Abhi_123shek/" target="_blank" rel="noreferrer">
                    <Code2 size={17} /> LeetCode </a>
                <a href="mailto:abhishekpatel.cs231008@gmail.com"><Mail size={17}/> Email</a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="photo-ring">
                <div className="photo-card">
                  <img src="/profile.jpg" alt="Abhishek Patel" />
                </div>
              </div>
              <div className="floating-card fc-one"><Code2 size={18}/><div><strong>350+</strong><span>LeetCode Problems</span></div></div>
              <div className="floating-card fc-two"><Trophy size={18}/><div><strong>Rank 1</strong><span>4th Semester</span></div></div>
              <div className="code-chip">&lt;build /&gt;</div>
            </div>
          </div>
          <button className="scroll-cue" onClick={() => go("about")}>Scroll to explore <ChevronRight size={16}/></button>
        </section>

        <section id="about" className="section dark-section">
          <div className="container">
            <div className="section-heading">
              <span>01 — ABOUT ME</span>
              <h2>Turning ideas into <em>working products.</em></h2>
            </div>
            <div className="about-grid">
              <div className="about-text">
                <p className="lead">I'm a final-year Computer Science Engineering student at Bansal Institute of Science & Technology, Bhopal.</p>
                <p>My core strengths are problem solving, data structures and algorithms, and full-stack web development. I enjoy learning new technologies and turning requirements into useful applications.</p>
                <p>I'm currently looking for an entry-level Software Developer role where I can contribute, learn from experienced teams and grow as an engineer.</p>
              </div>
              <div className="stats">
                <div><strong>8.26</strong><span>CGPA / 10</span></div>
                <div><strong>350+</strong><span>LeetCode</span></div>
                <div><strong>3</strong><span>Featured Projects</span></div>
                <div><strong>2027</strong><span>Graduation</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="container">
            <div className="section-heading">
              <span>02 — SKILLS</span>
              <h2>My technical <em>toolkit.</em></h2>
            </div>
            <div className="skill-grid">
              {skills.map(({icon: Icon, title, text}) => (
                <div className="skill-card" key={title}>
                  <div className="icon-box"><Icon size={21}/></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
            <div className="tech-strip">
              <span>Also working with</span>
              <div>{["REST APIs", "JWT", "Git", "GitHub", "VS Code", "Postman", "MongoDB Compass", "OOP", "DBMS", "DSA"].map(x => <b key={x}>{x}</b>)}</div>
            </div>
          </div>
        </section>

        <section id="projects" className="section dark-section">
          <div className="container">
            <div className="section-heading row-heading">
              <div><span>03 — PROJECTS</span><h2>Things I've <em>built.</em></h2></div>
              <p>Selected work from my full-stack development journey.</p>
            </div>
            <div className="project-list">
              {projects.map((p) => (
                <article className="project-card" key={p.title}>
                  <div className="project-number">{p.number}</div>
                  <div className="project-main">
                    <div className="project-top"><span>{p.type}</span><a href={p.github} onClick={(e)=>e.preventDefault()}><Github size={18}/></a></div>
                    <h3>{p.title}</h3>
                    <h4>{p.subtitle}</h4>
                    <p>{p.description}</p>
                    <div className="tags">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
                  </div>
                  <div className="project-arrow"><ArrowUpRight /></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section">
          <div className="container">
            <div className="section-heading">
              <span>04 — EDUCATION & ACHIEVEMENTS</span>
              <h2>My <em>journey.</em></h2>
            </div>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-icon"><GraduationCap /></div>
                <div><span>2023 — 2027</span><h3>B.Tech — Computer Science Engineering</h3><p>Bansal Institute of Science & Technology, Bhopal · CGPA 8.26/10</p></div>
              </div>
              <div className="timeline-item">
                <div className="timeline-icon"><Award /></div>
                <div><span>2026</span><h3>First Rank — Fourth Semester University Examination</h3><p>Recognized for academic performance and consistent effort.</p></div>
              </div>
              <div className="timeline-item">
                <div className="timeline-icon"><Trophy /></div>
                <div><span>2026</span><h3>350+ LeetCode Problems</h3><p>Strengthened data structures, algorithms and problem-solving skills.</p></div>
              </div>
            </div>
            <div className="certs">
              <h3>Certifications</h3>
              <div className="cert-grid">
                <span>SQL Basics — HackerRank <small>Mar 2026</small></span>
                <span>JavaScript Essentials 1 — Cisco <small>Nov 2024</small></span>
                <span>C++ Language — Saylor <small>Nov 2024</small></span>
                <span>Principles of Human Communication — Saylor <small>Nov 2024</small></span>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section dark-section">
          <div className="container contact-wrap">
            <div>
              <span className="section-kicker">05 — CONTACT</span>
              <h2>Let's build something<br/><em>great together.</em></h2>
              <p>Have an opportunity, project or just want to connect? My inbox is always open.</p>
            </div>
            <div className="contact-links">
              <a href="mailto:abhishekpatel.cs231008@gmail.com"><Mail/><span><small>Email</small>abhishekpatel.cs231008@gmail.com</span><ArrowUpRight/></a>
              <a href="tel:+918450878452"><Phone/><span><small>Phone</small>+91 8450878452</span><ArrowUpRight/></a>
              <div><MapPin/><span><small>Location</small>Bhopal, Madhya Pradesh</span></div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Abhishek Patel</span>
          <span>Designed & built with React.js</span>
          <button onClick={() => go("home")}>Back to top ↑</button>
        </div>
      </footer>
    </div>
  );
}

export default App;