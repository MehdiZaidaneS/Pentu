import { FaArrowUpRightFromSquare, FaSquareGithub } from 'react-icons/fa6'
import { TbWorld } from "react-icons/tb";

function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <span className="project-number">{project.number}</span>

      <div className="project-card-content">
        <div className="project-card-header">
          <h3>{project.name}</h3>

          <div className="project-actions">
            {project.github && (
              <a
                className="project-link"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} on GitHub`}
                title="GitHub"
              >
                <FaSquareGithub aria-hidden="true" size="30px" />
              </a>
            )}

            {project.live && (
              <a
                className="project-link"
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.name} live`}
                title="Live project"
              >
                <FaArrowUpRightFromSquare aria-hidden="true" size="26px"/>
                
              </a>
            )}
          </div>
        </div>

        <p>{project.description}</p>

        <ul className="project-highlights">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        <div className="project-tags" aria-label="Project technologies">
          {project.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProjectCard
