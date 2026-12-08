import React from 'react'
import './Skills.css'
import {
  FaBrain,
  FaCloud,
  FaCodeBranch,
  FaCss3,
  FaDiagramProject,
  FaJava,
  FaNetworkWired,
  FaPython,
  FaWandMagicSparkles,
} from 'react-icons/fa6'
import {
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFigma,
  SiFlask,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiGrafana,
  SiHtml5,
  SiInfluxdb,
  SiJenkins,
  SiJavascript,
  SiMariadb,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiRender,
  SiUml,
  SiVercel,
} from 'react-icons/si'

const skillIcons = {
  JavaScript: SiJavascript,
  React: SiReact,
  HTML5: SiHtml5,
  CSS3: FaCss3,
  Python: FaPython,
  Java: FaJava,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  Flask: SiFlask,
  FastAPI: SiFastapi,
  'REST APIs': FaNetworkWired,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  MariaDB: SiMariadb,
  MongoDB: SiMongodb,
  'Microsoft Azure': FaCloud,
  Docker: SiDocker,
  'CI/CD': FaCodeBranch,
  Jenkins: SiJenkins,
  Git: SiGit,
  GitHub: SiGithub,
  Vercel: SiVercel,
  Render: SiRender,
  'Azure DevOps': FaDiagramProject,
  Postman: SiPostman,
  Grafana: SiGrafana,
  InfluxDB: SiInfluxdb,
  'Google Gemini AI': SiGooglegemini,
  'LLM Integration': FaBrain,
  'AI API Integration': FaWandMagicSparkles,
  UML: SiUml,
  Figma: SiFigma,
}

const skillGroups = [
  {
    name: 'Frontend',
    description: 'Building responsive, accessible, and user-friendly interfaces.',
    skills: [
      'JavaScript',
      'React',
      'HTML5',
      'CSS3'
    ],
  },
  {
    name: 'Backend',
    description: 'Developing server-side applications, APIs, and application logic.',
    skills: [
      'Python',
      'Java',
      'Node.js',
      'Express.js',
      'Flask',
      'FastAPI',
      'REST APIs'
    ],
  },
  {
    name: 'Database',
    description: 'Designing, managing, and working with relational and NoSQL databases.',
    skills: [
      'PostgreSQL',
      'MySQL',
      'MariaDB',
      'MongoDB'
    ],
  },
  {
    name: 'DevOps & Cloud',
    description: 'Managing cloud infrastructure, deployment pipelines, and development environments.',
    skills: [
      'Microsoft Azure',
      'Docker',
      'CI/CD',
      'Jenkins',
      'Git',
      'GitHub',
      'Vercel',
      'Render',
      'Azure DevOps'
    ],
  },
  {
    name: 'Tools & AI',
    description: 'Using development tools and AI technologies to improve software development.',
    skills: [
      'Postman',
      'Grafana',
      'InfluxDB',
      'Google Gemini AI',
      'LLM Integration',
      'AI API Integration',
      'UML',
      'Figma'
    ],
  },
];

function Skills() {
  return (
    <section className="skills-section" aria-labelledby="skills-heading">
      <div className="skills-content">
        <p className="skills-label">What I work with</p>
        <h2 id="skills-heading">Skills</h2>
        <p className="skills-intro">
          The tools and technologies I use to bring ideas to life.
        </p>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.name}>
              <h3>{group.name}</h3>
              <p>{group.description}</p>
              <ul className="skill-list" aria-label={`${group.name} skills`}>
                {group.skills.map((skill) => {
                  const Icon = skillIcons[skill]

                  return (
                    <li className="skill-item" key={skill}>
                      <Icon aria-hidden="true" />
                      <span>{skill}</span>
                    </li>
                  )
                })}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
