
import React, { useState } from 'react'
import "./PortfolioCreator.css"
import Skip from '../Skip/Skip'

function PortfolioCreator() {

  const [portfolioButtons, setPortfolioButtons] = useState([
    { name: "About Me", included: false },
    { name: "Projects", included: false },
    { name: "Skills", included: false},
    { name: "Education", included: false },
    { name: "Work Experience", included: false }
  ])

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
              backgroundColor: button.included   ? "white" : ""
            }}
            key={button.name}
            onClick={() => handleClick(button.name)}
          >
            {button.name}
          </button>
        ))}
      </div>

      <Skip />
    </div>
  )
}

export default PortfolioCreator
