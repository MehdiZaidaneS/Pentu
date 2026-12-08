

function ExperienceCard({ experience }) {
  return (
    <article className="experience-card">
      <span className="experience-marker" aria-hidden="true" />
      <div className="experience-card-content">
        <p className="experience-date">{experience.dates}</p>
        <h3>{experience.role}</h3>
        <p className="experience-company">{experience.company}</p>
        <p className="experience-description">{experience.description}</p>

        {experience.responsibilities?.length > 0 && (
          <ul className="experience-responsibilities">
            {experience.responsibilities.map((responsibility) => (
              <li key={responsibility}>{responsibility}</li>
            ))}
          </ul>
        )}

        {experience.technologies?.length > 0 && (
          <ul className="experience-technologies" aria-label="Technologies used">
            {experience.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}

export default ExperienceCard