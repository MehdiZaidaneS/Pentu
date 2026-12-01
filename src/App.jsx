import { useState } from 'react'
import './App.css'
import LandingPage from './pages/LandingPage/LandingPage'
import SocialMedia from './pages/SocialMedia/SocialMedia'
import ProfileInfo from './pages/ProfileInfo/ProfileInfo'
import Skip from './pages/Skip/Skip'
import PortfolioCreator from './pages/PortfolioCreator/PortfolioCreator'
import AboutMe from './pages/AboutMe/AboutMe'
import Projects from './pages/Projects/Projects'
import Skills from './pages/Skills/Skills'
import Education from './pages/Education/Education'
import WorkExperience from './pages/WorkExperience/WorkExperience'

function App() {

   const [career, setCareer] = useState("")
   const [portfolioButtons, setPortfolioButtons] = useState([
    { name: "About Me", included: false, component: <AboutMe /> },
    { name: "Projects", included: false, component: <Projects /> },
    { name: "Skills", included: false, component: <Skills />},
    { name: "Education", included: false, component: <Education /> },
    { name: "Work Experience", included: false, component: <WorkExperience /> }
  ])

  return (
    <div className='app-container'>
      <ProfileInfo career={career}/>
      <SocialMedia />
      {
        career == "" &&
        <LandingPage career={career} setCareer={setCareer} />
      }
      {
        career &&
        <PortfolioCreator portfolioButtons={portfolioButtons} setPortfolioButtons={setPortfolioButtons} />
      }

      {
        portfolioButtons.map(button => {
          if(button.included== true){
            return(
              button.component
            )
          }
        })
      }
      
      
      
    </div>
  )
}

export default App
