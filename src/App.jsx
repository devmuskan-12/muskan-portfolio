import { NavLink, Routes, Route } from 'react-router-dom';
import './App.css';

const skills = [
  'HTML', 'CSS', 'JavaScript', 'React',
  'Node.js', 'Express.js', 'MongoDB'
];

function Navbar() {
  const links = [
    ['Home', '/'],
    ['About', '/about'],
    ['Skills', '/skills'],
    ['Projects', '/projects'],
    ['Education', '/education'],
    ['Contact', '/contact']
  ];

  return (
    <header className="navbar">
      <NavLink to="/" className="logo">
        Muskan<span>.</span>
      </NavLink>

      <nav>
        {links.map(([name, path]) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            {name}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <p className="welcome">WELCOME TO MY PORTFOLIO</p>
      <h1>Hi, I'm <span>Syeda Muskan Fatima</span></h1>
      <h2>Student & Full Stack Developer</h2>
      <p>
        I am learning frontend and backend development
        and building my skills one project at a time.
      </p>
      <NavLink to="/about" className="main-button">
        About Me
      </NavLink>
    </section>
  );
}

function About() {
  return (
    <section className="section">
      <h2>About <span>Me</span></h2>
      <p>
        My name is Syeda Muskan Fatima. I am a student
        pursuing my BA and learning Full Stack Web Development.
        I enjoy learning new technologies and creating websites.
      </p>
    </section>
  );
}

function Skills() {
  return (
    <section className="section">
      <h2>My <span>Skills</span></h2>
      <p>Technologies I am currently learning:</p>
      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section">
      <h2>My <span>Projects</span></h2>
      <div className="project-card">
        <h3>Personal Portfolio Website</h3>
        <p>
          A portfolio website made with React and CSS
          to introduce myself and show my learning journey.
        </p>
        <p className="status">More projects coming soon!</p>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section">
      <h2>My <span>Education</span></h2>
      <div className="project-card">
        <h3>BA (Pursuing)</h3>
        <p>Currently continuing my education.</p>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section">
      <h2>Contact <span>Me</span></h2>
      <p>Thank you for visiting my portfolio!</p>
      <p>You can add your email and social links here later.</p>
    </section>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Contact />
    </>
  );
}

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/education" element={<Education />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<h2 className="not-found">Page Not Found</h2>} />
        </Routes>
      </main>

      <footer>
        <p>© 2026 Syeda Muskan Fatima | Personal Portfolio</p>
      </footer>
    </div>
  );
}

export default App;