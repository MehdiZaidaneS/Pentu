import React from 'react'
import "./Skip.css"

function Skip({ portfolioButtons, setPortfolioButtons }) {

  const handleClick = () => {
    setPortfolioButtons(prev =>
      prev.map(button => ({
        ...button,
        included: true
      }))
    )
  }

  return (
    <div className='skip-container'>
      <p onClick={handleClick}>
        Skip & Generate Portfolio
      </p>
    </div>
  )
}

export default Skip