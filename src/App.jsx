import './App.css'

function App() {
  const projects = [
    {
      id: 1,
      title: "E-commerce Platform",
      category: "React • NextJS • TypeScript",
      description: "A full-featured e-commerce platform with user authentication, shopping cart, and payment integration.",
      image: "/api/placeholder/300/200",
      color: "#4a7c59"
    },
    {
      id: 2,
      title: "Task Management App",
      category: "Vue • Firebase • CSS",
      description: "A collaborative task management tool for teams with real-time updates and notifications.",
      image: "/api/placeholder/300/200",
      color: "#7a8471"
    },
    {
      id: 3,
      title: "Portfolio Website",
      category: "React • CSS • JavaScript",
      description: "A responsive portfolio to showcase my skills and projects built with modern web technologies.",
      image: "/api/placeholder/300/200",
      color: "#4a7c59"
    },
    {
      id: 4,
      title: "Weather App",
      category: "React • JavaScript",
      description: "A simple and elegant weather application that fetches real-time data using Weather API.",
      image: "/api/placeholder/300/200",
      color: "#4a7c59"
    },
    {
      id: 5,
      title: "Blog Platform",
      category: "Node • MongoDB",
      description: "A full-stack blogging built with a modern tech stack for creating and managing blog posts.",
      image: "/api/placeholder/300/200",
      color: "#7a8471"
    },
    {
      id: 6,
      title: "Data Visualization Dashboard",
      category: "D3.js • React",
      description: "Interactive dashboard for visualizing complex datasets with custom charts and graphs.",
      image: "/api/placeholder/300/200",
      color: "#4a7c59"
    }
  ];

  return (
    <div className="portfolio">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Joseph Wambua</h1>
          <p className="hero-subtitle">Frontend Engineer</p>
          <p className="hero-description">
            I build clean, modern, and performant web applications with a focus on user experience.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">View Work</button>
            <button className="btn-secondary">Contact</button>
          </div>
          <div className="social-links">
            <a href="#" className="social-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a href="#" className="social-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
        </div>
      </section>

      

      {/* Projects Section */}
      <section className="projects">
        <div className="projects-header">
          <h2 className="projects-title">My Work</h2>
          <p className="projects-subtitle">A selection of my recent projects.</p>
        </div>
        
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image" style={{backgroundColor: project.color}}>
                <span className="project-number">{project.id}</span>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-category">{project.category}</p>
                <p className="project-description">{project.description}</p>
                <div className="project-buttons">
                  <button className="btn-project-primary">Live</button>
                  <button className="btn-project-secondary">Code</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact">
        <div className="contact-content">
          <h2 className="contact-title">Get In Touch</h2>
          <p className="contact-subtitle">
            I'm currently available for freelance work and open to discussing new projects.
          </p>
          
          <div className="contact-buttons">
            <a href="mailto:joseph.wambua@example.com" className="btn-contact-primary">
              joseph.wambua@example.com
            </a>
            <button className="btn-contact-secondary">Schedule a Call</button>
          </div>

          <form className="contact-form">
            <input type="text" placeholder="Your Name" className="form-input" />
            <input type="email" placeholder="Your Email" className="form-input" />
            <textarea placeholder="Your Message" className="form-textarea" rows="5"></textarea>
            <button type="submit" className="btn-form-submit">Send Message</button>
          </form>
        </div>
      </section>
    </div>
  )
}

export default App
