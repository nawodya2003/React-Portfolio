import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { projects } from '../data/projects'

const Projects = () => {
  return (
    <section id="projects">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <h2>Projects</h2>
          <p>{projects.length} projects across web, automation, and AI</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <article key={project.title} className="project-card" data-aos="fade-up" data-aos-delay={i * 100}>
              <div className={`project-img${project.art ? ` project-art project-art--${project.art}` : ''}`}>
                {project.image ? (
                  <img src={project.image} alt="" />
                ) : (
                  <span>{project.artLabel}</span>
                )}
              </div>
              <div className="project-body">
                <div className="project-heading">
                  <span className="project-category">{project.category}</span>
                  {project.visibility && (
                    <span className="project-visibility">{project.visibility}</span>
                  )}
                </div>
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className="project-tech">
                  {project.tech.map(t => <span key={t}>{t}</span>)}
                </div>
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <span className="btn btn-primary">
                    <FaGithub /> {project.visibility ? 'View private repo' : 'GitHub'} <FaExternalLinkAlt style={{ fontSize: '0.75rem' }} />
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
