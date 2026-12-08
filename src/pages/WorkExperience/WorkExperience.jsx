import React from 'react'
import './WorkExperience.css'
import ExperienceCard from './ExperienceCard'

function WorkExperience() {

  const experiences = [
  {
    role: 'Software Developer',
    company: 'Crementum Oy',
    dates: 'April 2022 - October 2022',
    description: 'Worked on software development projects involving sensor data processing, visualization, and cloud-based applications.',
    responsibilities: [
      'Developed and maintained Java applications for processing and visualizing sensor data.',
      'Participated in code reviews, debugging, bug fixing, and software testing.',
      'Worked with databases and data integration.',
      'Deployed and maintained applications using Microsoft Azure Cloud Services.',
      'Used Azure DevOps for source control and development workflows.',
      'Monitored application performance and data using Grafana and InfluxDB.',
    ],
    technologies: [
      'Java',
      'Microsoft Azure',
      'Azure DevOps',
      'InfluxDB',
      'Grafana',
      'PuTTY',
      'SQL',
      'Git',
    ],
  },
];

  return (
    <section className="experience-section" aria-labelledby="experience-heading">
      <div className="experience-content">
        <p className="experience-label">Where I’ve made an impact</p>
        <h2 id="experience-heading">Work Experience</h2>
        <p className="experience-intro">
          The roles, teams, and experiences that have helped me grow.
        </p>

        {experiences.map((experience, index) => (
          <ExperienceCard key={index} experience={experience} />
        ))}
      </div>
    </section>
  )
}

export default WorkExperience
