
function EducationCard({ education }) {
  return (
    <article className="education-card">
          <span className="education-marker" aria-hidden="true" />
          <div>
            <p className="education-date">{education.date}</p>
            <h3>{education.degree}</h3>
            <p className="education-school">
              {education.institution}
            </p>
            <p className="education-description">
              {education.description}
            </p>
          </div>
        </article>
  )
}


export default EducationCard