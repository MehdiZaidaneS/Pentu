
import React from 'react'
import './AboutMe.css'
import profilePic from "../../images/mehdi-zaidane.jpg"

function AboutMe({ career = 'Full-Stack Developer' }) {
  return (
    <section className="about-me" aria-labelledby="about-me-heading">
      <div className="about-me-image">
        <img
          src={profilePic}
          alt="Mehdi Zaidane"
          className="about-me-photo"
        />
      </div>
      <div className="about-me-content">
        <p className="about-me-label">Get to know me</p>
        <h2 id="about-me-heading">About Me</h2>

        <p className="about-me-description">
          I'm Mehdi Zaidane, a {career} and third-year Software Engineering
          student at Metropolia UAS, Helsinki.
        </p>

        <p className="about-me-description">
          I've been developing software since 2020, working with technologies
          like React, Python and Node.js.
        </p>

        <p className="about-me-description">
          My current focus is on building scalable web applications and integrating AI solutions to enhance user experiences.
        </p>

        <div className="about-me-values">
          <span>Clean code</span>
          <span>Problem solving</span>
          <span>AI integration</span>
        </div>
      </div>
    </section>
  )
}

export default AboutMe
