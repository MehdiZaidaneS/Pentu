import React from 'react'
import "./SocialMedia.css"
import { FaSquareGithub } from "react-icons/fa6"
import { FaLinkedin } from "react-icons/fa"

function SocialMedia() {
  return (
    <div className="socialMedia-container">
      <a 
        href="https://github.com/MehdiZaidaneS" 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="GitHub"
      >
        <FaSquareGithub size={35} className="social-icon" />
      </a>

      <a 
        href="https://www.linkedin.com/in/mehdi-zaidane/" 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="LinkedIn"
      >
        <FaLinkedin size={35} className="social-icon" />
      </a>
    </div>
  )
}

export default SocialMedia