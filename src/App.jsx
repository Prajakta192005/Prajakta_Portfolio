

import { useEffect } from 'react'
import './App.css'
import profileImage from './assets/prajakta.jpeg'
import medimindImage from './assets/medimind.png'
import workpilotImage from './assets/workpilot.png'


const projects = [
  {
    number: '01',
    title: 'MediMind AI',
    category: 'AI ENGINEERING',
    tags: ['Generative AI', 'RAG', 'Healthcare'],
    image: medimindImage,
    description:
      'An AI-powered medical assistant that helps users understand information from uploaded medical documents through conversational question answering.',
    problem:
      'Finding relevant information inside lengthy PDF documents can be time-consuming.',
    solution:
      'Built a retrieval-augmented generation workflow that processes uploaded PDFs, retrieves relevant context and generates responses using an LLM.',
    tools: ['Python', 'FastAPI', 'Streamlit', 'LangChain', 'Pinecone', 'Groq'],
    github: 'https://github.com/Prajakta192005',
    type: 'AI / GenAI',
  },
  {
    number: '02',
    title: 'WorkPilot',
    category: 'FULL STACK DEVELOPMENT',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    image: workpilotImage,
    description:
      'A project management application for organizing workspaces, projects, tasks and users with role-based access control.',
    problem:
      'Teams need a structured way to organize projects, assign tasks and manage access.',
    solution:
      'Developed a full-stack application with authentication, role-based authorization and REST APIs for core project workflows.',
    tools: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'JWT'],
    github: 'https://github.com/Prajakta192005/Project-management',
    type: 'Software Engineering',
  },
  
]

const skillGroups = [
  {
    number: '01',
    title: 'Programming Languages',
    subtitle: 'The foundations',
    skills: ['Python', 'Java', 'JavaScript', 'SQL'],
  },
  {
    number: '02',
    title: 'Frontend Engineering',
    subtitle: 'Interfaces and experiences',
    skills: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive UI'],
  },
  {
    number: '03',
    title: 'Backend Engineering',
    subtitle: 'Logic, APIs and services',
    skills: ['Django', 'Django REST Framework', 'FastAPI', 'Node.js', 'Express.js', 'REST APIs', 'GraphQL'],
  },
  {
    number: '04',
    title: 'Databases',
    subtitle: 'Data storage and access',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Prisma ORM'],
  },
  {
    number: '05',
    title: 'AI and Generative AI',
    subtitle: 'Building intelligent applications',
    skills: ['LLMs', 'Generative AI', 'RAG', 'LangChain', 'Pinecone', 'Groq API', 'Prompt Engineering'],
  },
  {
    number: '06',
    title: 'Tools and Engineering',
    subtitle: 'Building and shipping',
    skills: ['Git', 'GitHub', 'Postman', 'Docker fundamentals', 'AWS fundamentals', 'Cypress'],
  },
]

const experiences = [
  {
    number: '01',
    role: 'Software Developer Intern',
    company: 'Prushal Technology Pvt. Ltd.',
    location: 'Pune, India',
    duration: 'January 2026 – July 2026',
    type: 'Software Development',
    points: [
      'Worked on CRM and e-commerce production platforms using Python, Django, React.js.',
      'Developed and worked with 15+ REST and GraphQL APIs for customer, product, order, payment and delivery workflows.',
      'Worked with MySQL, ORM operations, CRUD functionality, authentication and backend business logic.',
      'Integrated payment and delivery workflows involving Razorpay and Borzo.',
      'Used Postman, Cypress for API validation and application testing.',
      'Collaborated through Git, code reviews and Agile/Scrum development practices.',
    ],
    stack: ['Python', 'Django', 'React', 'Next.js', 'MySQL', 'GraphQL'],
  },
  {
    number: '02',
    role: 'Java Developer Intern',
    company: 'Innovative Programmers Hub',
    location: 'India',
    duration: 'June 2024 – July 2024',
    type: 'Java Development',
    points: [
      'Worked on a Commerce Academy application using Java technologies.',
      'Practiced Java, Servlets, JDBC and MySQL integration.',
      'Worked on backend logic and database connectivity.',
    ],
    stack: ['Java', 'Servlets', 'JDBC', 'MySQL'],
  },
]

const workingPrinciples = [
  {
    command: 'understand_problem()',
    title: 'Understand before building',
    description: 'I break a problem into smaller pieces, understand the requirements and plan a practical solution.',
  },
  {
    command: 'design_system()',
    title: 'Think end to end',
    description: 'I consider the frontend, backend, APIs, database and user experience as parts of one system.',
  },
  {
    command: 'build_and_test()',
    title: 'Build, test and improve',
    description: 'I develop features step by step, test important workflows and fix issues instead of ignoring edge cases.',
  },
  {
    command: 'integrate_ai()',
    title: 'Use AI where it adds value',
    description: 'I explore LLMs, retrieval and AI APIs to build useful features rather than adding AI just for appearance.',
  },
  {
    command: 'ship_and_learn()',
    title: 'Keep learning',
    description: 'I document my work, learn from feedback and continuously improve code quality and problem-solving.',
  },
]

const education = [
  {
    degree: 'Bachelor of Technology',
    field: 'Computer Science and Engineering',
    institution: 'D. Y. Patil College of Engineering & Technology',
    duration: 'November 2022 – June 2026',
    result: 'CGPA: 8.10 / 10',
  },
]

const certifications = [
  {
    name: 'AWS Cloud Practitioner Essentials',
    provider: 'Amazon Web Services',
  },
  {
    name: 'SQL Basic',
    provider: 'HackerRank',
  },
]

const achievements = [
  'Participated in HackEra 2024, a national-level hackathon.',
  'Built practical full-stack and Generative AI projects.',
  'Completed 6+ months of software development internship experience.',
]

function SectionHeading({ command, title, description }) {
  return (
    <div className="section-heading">
      <p className="terminal-label">&gt; {command}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-image-wrap">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className="project-image"
          onError={(event) => {
            event.currentTarget.style.display = 'none'
          }}
        />
        <span className="project-number">{project.number}</span>
        <span className="project-category">{project.category}</span>
      </div>

      <div className="project-content">
        <div className="tag-row">
          {project.tags.map((tag) => (
            <span className="tag" key={tag}>{tag}</span>
          ))}
        </div>

        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>

        <div className="project-details">
          <div>
            <h4>the_problem</h4>
            <p>{project.problem}</p>
          </div>
          <div>
            <h4>what_i_built</h4>
            <p>{project.solution}</p>
          </div>
        </div>

        <div className="project-tools">
          {project.tools.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>

        <a
          className="text-link"
          href={project.github}
          target="_blank"
          rel="noreferrer"
        >
          View on GitHub ↗
        </a>
      </div>
    </article>
  )
}

function App() {


  useEffect(() => {
  const elements = document.querySelectorAll(
    '.content-section, .metric, .experience-card, .project-card, .principle-card, .skill-card, .education-card'
  )

  elements.forEach((element) => {
    element.classList.add('reveal')
  })

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    },
    {
      threshold: 0.12,
    }
  )

  elements.forEach((element) => observer.observe(element))

  return () => observer.disconnect()
}, [])
  return (
    <div className="portfolio">
      <header className="navbar">
        <a href="#home" className="brand">
          <span className="brand-mark">pk</span>
          <span>PRAJAKTA.KADAM</span>
        </a>

        <nav className="nav-links">
          <a href="#about">about</a>
          <a href="#experience">experience</a>
          <a href="#projects">projects</a>
          <a href="#how-i-work">how_i_work</a>
          <a href="#toolkit">toolkit</a>
          <a href="#education">education</a>
          <a href="#contact">contact</a>
        </nav>

        <a
          className="resume-link"
          href="/Prajakta_Resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Resume ↗
        </a>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <p className="terminal-label">&gt; hello_world.py</p>
            <p className="hero-intro">Hello, I'm Prajakta, and I'm</p>

            <h1>
              a software
              <br />
              <span>developer.</span>
            </h1>

            <p className="hero-description">
              I build useful digital products, reliable backend systems and
              AI-powered applications. I enjoy turning ideas into working
              software — from APIs and databases to intelligent user experiences.
            </p>

            <div className="hero-specialties">
              <span>SOFTWARE ENGINEERING</span>
              <span>FULL STACK</span>
              <span>APPLIED AI</span>
              <span>GENERATIVE AI</span>
            </div>

            <div className="hero-actions">
              <a href="#projects" className="button button-primary">Explore my work ↗</a>
              <a href="#contact" className="button button-outline">Get in touch</a>
            </div>

            <p className="location-line">
              <span className="status-dot"></span> Pune, Maharashtra, India
            </p>
          </div>

          <div className="hero-visual">
            <div className="photo-frame">
              <img
                src={profileImage}
                alt="Prajakta Kadam"
                className="profile-image"
              />
            </div>
            <div className="photo-caption">
              <span>Prajakta Kadam</span>
              <span>SOFTWARE · BACKEND · AI</span>
            </div>
            <div className="floating-code">
              <span>const developer = {'{'}</span>
              <span>  build: "software",</span>
              <span>  explore: "AI",</span>
              <span>  mindset: "always_learning"</span>
              <span>{'}'}</span>
            </div>
          </div>
        </section>

  {/* METRICS STRIP */}
<section className="metrics-strip" aria-label="Career highlights">
  <div className="metric">
    <strong>BUILD</strong>
    <span>Ideas into Applications</span>
  </div>

  <div className="metric">
    <strong>CREATE</strong>
    <span>AI-Powered Solutions</span>
  </div>

  <div className="metric">
    <strong>DEVELOP</strong>
    <span>Full-Stack Experiences</span>
  </div>

  <div className="metric">
    <strong>SOLVE</strong>
    <span>Real-World Problems</span>
  </div>

  <div className="metric">
    <strong>EVOLVE</strong>
    <span>Learn. Build. Improve.</span>
  </div>
</section>



<section className="tech-marquee">
  <div className="marquee-track">
    {[1, 2].map((item) => (
      <div className="marquee-group" key={item}>
        <span>PYTHON</span>
        <span className="marquee-star"></span>
        <span>REACT.JS</span>
        <span className="marquee-star"></span>
        <span>DJANGO</span>
        <span className="marquee-star"></span>
        <span>GENERATIVE AI</span>
        <span className="marquee-star"></span>
        <span>LANGCHAIN</span>
        <span className="marquee-star"></span>
        <span>REST APIs</span>
        <span className="marquee-star"></span>
        <span>POSTGRESQL</span>
        <span className="marquee-star"></span>
        <span>PROBLEM SOLVING</span>
        <span className="marquee-star"></span>
      </div>
    ))}
  </div>
</section>
        {/* ABOUT */}
        <section className="section-shell content-section" id="about">
          <SectionHeading
            command="who am i"
            title="A developer who likes to build."
            description="A little about my journey, interests and the kind of problems I enjoy solving."
          />

          <div className="about-grid">
            <div className="about-main">
              <p>
                I'm a Computer Science graduate interested in building
                software that solves real problems. My experience includes
                working on production web applications, developing APIs,
                connecting databases and building full-stack features.
              </p>
              <p>
                Alongside software development, I'm exploring Artificial
                Intelligence and Generative AI. I've worked on an AI medical
                assistant using retrieval-augmented generation, LLM APIs and
                vector search.
              </p>
              <p>
                I enjoy understanding how systems work behind the interface:
                how data moves, how APIs communicate, how databases support
                applications and how AI can make products more useful.
              </p>
            </div>

            <div className="profile-terminal">
              <div className="terminal-top">
                <span></span><span></span><span></span>
                <p>profile.py</p>
              </div>
              <div className="terminal-body">
                <p><span>name</span>: "Prajakta Kadam"</p>
                <p><span>role</span>: "Software Developer"</p>
                <p><span>focus</span>: "Software + AI Engineering"</p>
                <p><span>degree</span>: "B.Tech Computer Science"</p>
                <p><span>based_in</span>: "Pune, India"</p>
                <p><span>interests</span>: ["Backend", "Full Stack", "GenAI"]</p>
                <p className="terminal-success">1 profile loaded · ready to build ▍</p>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="section-shell content-section" id="experience">
          <SectionHeading
            command="git log --career"
            title="Experience that shaped my skills."
            description="A timeline of internships, engineering work and practical learning."
          />

          <div className="experience-list">
            {experiences.map((item) => (
              <article className="experience-card" key={item.number}>
                <div className="experience-number">{item.number}</div>
                <div className="experience-main">
                  <div className="experience-topline">
                    <span className="eyebrow">{item.type}</span>
                    <span className="experience-date">{item.duration}</span>
                  </div>
                  <h3>{item.role}</h3>
                  <p className="company-line">{item.company} · {item.location}</p>
                  <ul>
                    {item.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                  <div className="stack-row">
                    {item.stack.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section-shell content-section" id="projects">
          <SectionHeading
            command="ls ./projects"
            title="Things I've built."
            description="A mix of full-stack applications, backend engineering and applied AI experiments."
          />

          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard project={project} key={project.number} />
            ))}
          </div>
        </section>

        {/* HOW I WORK */}
        <section className="section-shell content-section" id="how-i-work">
          <SectionHeading
            command="engineering.principles"
            title="How I work."
            description="The habits I try to bring to every engineering problem."
          />

          <div className="principles-grid">
            {workingPrinciples.map((item, index) => (
              <article className="principle-card" key={item.command}>
                <span className="principle-index">0{index + 1}</span>
                <p className="terminal-label">{item.command}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* TOOLKIT */}
        <section className="section-shell content-section" id="toolkit">
          <SectionHeading
            command="import toolkit"
            title="Technologies I work with."
            description="My current engineering toolkit across software development and applied AI."
          />

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-card" key={group.number}>
                <div className="skill-card-top">
                  <span>{group.number}</span>
                  <span>+</span>
                </div>
                <p className="eyebrow">{group.subtitle}</p>
                <h3>{group.title}</h3>
                <div className="skill-list">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section-shell content-section" id="education">
          <SectionHeading
            command="education"
            title="Learning never stops."
            description="My academic foundation and certifications."
          />

          <div className="education-grid">
            <div className="education-card">
              <p className="eyebrow">UNDERGRADUATE</p>
              {education.map((item) => (
                <div key={item.degree}>
                  <h3>{item.degree}</h3>
                  <h4>{item.field}</h4>
                  <p>{item.institution}</p>
                  <span>{item.duration}</span>
                  <strong>{item.result}</strong>
                </div>
              ))}
            </div>

            <div className="education-card">
              <p className="eyebrow">CERTIFICATIONS</p>
              {certifications.map((item) => (
                <div className="certification-item" key={item.name}>
                  <h3>{item.name}</h3>
                  <p>{item.provider}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="achievement-block">
            <p className="eyebrow">ACHIEVEMENTS & HIGHLIGHTS</p>
            <ul>
              {achievements.map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section-shell content-section contact-section" id="contact">
          <div className="contact-panel">
            <div>
              <p className="terminal-label">&gt; ping prajakta</p>
              <h2>Let's build something meaningful.</h2>
              <p>
                I'm open to opportunities in Software Engineering, Python
                Development, Full Stack Development and AI Engineering.
                If you're building something interesting, let's connect.
              </p>
            </div>

            <div className="contact-links">
              <a href="mailto:prajktakadam927@gmail.com" className="contact-email">
                prajktakadam927@gmail.com ↗
              </a>
              <a href="https://github.com/Prajakta192005" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href="https://linkedin.com/in/prajakta-kadam-69389b263" target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href="/Prajakta_Resume.pdf" target="_blank" rel="noreferrer">
                Resume ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="footer-brand">prajakta.</a>
        <p>Designed and built by Prajakta Kadam · © 2026</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default App
