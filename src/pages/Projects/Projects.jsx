import React from 'react'
import './Projects.css'
import ProjectCard from './ProjectCard'

function Projects({ projects }) {
  return (
    <section className="projects-section" aria-labelledby="projects-heading">
      <div className="projects-content">
        <p className="projects-label">Selected work</p>
        <h2 id="projects-heading">Projects</h2>
        <p className="projects-intro">
          A closer look at the ideas I’ve turned into digital experiences.
        </p>

        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
        
      </div>
    </section>
  )
}

export default Projects
