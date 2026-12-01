
import React, { useState } from 'react'
import "./PortfolioCreator.css"
import Skip from '../Skip/Skip'
import AboutMe from '../AboutMe/AboutMe'
import Projects from '../Projects/Projects'
import Skills from '../Skills/Skills'
import Education from '../Education/Education'
import WorkExperience from '../WorkExperience/WorkExperience'
import { FaAnglesDown } from "react-icons/fa6";

function PortfolioCreator({ portfolioButtons, setPortfolioButtons }) {


  const handleClick = (name) => {
    setPortfolioButtons(prev =>
      prev.map(button =>
        button.name === name
          ? { ...button, included: !button.included }
          : button
      )
    )
  }

  return (
    <div className='portfolioCreator-container'>
      <h1>What do you want to include?</h1>

      <div className='portfolioOptions'>
        {portfolioButtons.map((button) => (
          <button
            className='action-button'
            style={{
              backgroundColor: button.included ? "white" : ""
            }}
            key={button.name}
            onClick={() => handleClick(button.name)}
          >
            {button.name}
          </button>
        ))}
      </div>

      <Skip portfolioButtons={portfolioButtons} setPortfolioButtons={setPortfolioButtons} />

      <div className='scroll-button'>
        <span>Scroll Down</span>
        <FaAnglesDown size={16} style={{justifyContent: "center", margin:"0 auto" }} />
      </div>


    </div>
  )
}

export default PortfolioCreator
