import React from 'react'
import './Education.css'
import EducationCard from './EducationCard'

function Education() {

  const educations = [
    {
      date: '2024 - Present',
      degree: 'Bachelor of Engineering in Information Technology',
      institution: 'Metropolia University of Applied Sciences',
      description: 'Specializing in Software Engineering, with a focus on full-stack development, software design, databases, cloud technologies, and AI.',
    },
    {
      date: '2020 - 2023',
      degree: 'Vocational Qualification in Information and Communications Technology',
      institution: 'Varia Vocational School',
      description: 'Studied software development and fundamental IT skills, building a foundation in programming and software engineering.',
    },
  ];

  return (
    <section className="education-section" aria-labelledby="education-heading">
      <div className="education-content">
        <p className="education-label">The learning behind the work</p>
        <h2 id="education-heading">Education</h2>
        <p className="education-intro">
          A few of the milestones that have shaped my journey so far.
        </p>
      </div>

      <div className="education-cards">
        {educations.map((education, index) => (
          <EducationCard key={index} education={education} />
        ))}
      </div>


    </section>
  )
}

export default Education
