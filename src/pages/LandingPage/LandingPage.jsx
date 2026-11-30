import React, { useState } from 'react'
import "./LandingPage.css"

function LandingPage({ career, setCareer }) {
  return (
    <div className='landingPage-container'>
      <h1>Choose Specialization:</h1>
      <div className='careerOptions'>
        <button onClick={() => setCareer("Full-Stack Web")} className='action-button' >Full-Stack Web</button>
        <button onClick={() => setCareer("Mobile Developer")} className='action-button' /*disabled*/>Mobile Developer</button>
      </div>

    </div>
  )
}

export default LandingPage