import { useState } from 'react'
import './App.css'
import LandingPage from './pages/LandingPage/LandingPage'
import SocialMedia from './pages/SocialMedia/SocialMedia'
import ProfileInfo from './pages/ProfileInfo/ProfileInfo'
import Skip from './pages/Skip/Skip'
import PortfolioCreator from './pages/PortfolioCreator/PortfolioCreator'

function App() {

   const [career, setCareer] = useState("")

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
        <PortfolioCreator />
      }
      
      
    </div>
  )
}

export default App
