import React, { useEffect, useState } from 'react'
import "./Skip.css"

function Skip({ portfolioButtons, setPortfolioButtons }) {

  const [shouldScroll, setShouldScroll] = useState(false)

  const handleClick = () => {
    setPortfolioButtons(prev =>
      prev.map(button => ({
        ...button,
        included: true
      }))
    )

    setShouldScroll(true)
  }

  useEffect(() => {
    if (shouldScroll) {
      requestAnimationFrame(() => {
        document.getElementById('portfolio-sections')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      })

      setShouldScroll(false)
    }
  }, [portfolioButtons, shouldScroll])

  return (
    <div className='skip-container'>
      <p onClick={handleClick}>
        Skip & Generate Portfolio
      </p>
    </div>
  )
}

export default Skip