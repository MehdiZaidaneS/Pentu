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
    { name: "Skills", included: false, component: <Skills /> },
    { name: "Education", included: false, component: <Education /> },
    { name: "Work Experience", included: false, component: <WorkExperience /> }
  ])

  const projects = [
    {
      number: 1,
      name: "Vibely",
      description: "A social networking platform for discovering events, connecting with people, and communicating with others.",
      technologies: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "Google Gemini AI"],
      highlights: [
        "Developed a full-stack social networking platform as part of a team of four.",
        "Integrated Google Gemini AI to provide personalized event recommendations.",
        "Implemented private messaging and public chat rooms using Socket.IO.",
        "Built user authentication, profiles, friend requests, and notifications.",
        "Designed a responsive interface and REST API."
      ],
      github: "https://github.com/MehdiZaidaneS/Vibely",
      live: "https://social-networking-app-cxqd.onrender.com/"
    },
    {
      number: 2,
      name: "EuroVote",
      description: "A Eurovision voting application where users can create or join rooms, vote for participating countries, and view final rankings.",
      technologies: ["React", "Python", "FastAPI", "PostgreSQL", "SQLAlchemy"],
      highlights: [
        "Designed and developed a full-stack Eurovision voting application.",
        "Implemented room creation and joining with unique room codes.",
        "Built an interactive voting system with drag-and-drop point allocation and vote submission.",
        "Developed REST API endpoints for rooms, users, votes, and results.",
        "Implemented automated backend and API tests using Pytest.",
        "Deployed the frontend on Vercel and backend on Render."
      ],
      github: "https://github.com/MehdiZaidaneS/EuroVote",
      live: "https://euro-vote.vercel.app"
    },
    {
      number: 3,
      name: "EuropeYard",
      description: "A web-based adaptation of the Scotland Yard board game.",
      technologies: ["Python", "Flask", "HTML", "CSS", "JavaScript"],
      highlights: [
        "Developed a browser-based adaptation of the Scotland Yard board game.",
        "Implemented game functionality and player interactions.",
        "Integrated Leaflet for interactive map functionality.",
        "Used REST Countries API to retrieve country information and flags.",
        "Designed the user interface using HTML and CSS."
      ],
      github: "https://github.com/MehdiZaidaneS/EuropeYard"
    }
  ]

  return (
    <div className='app-container'>
      <ProfileInfo career={career} />
      <SocialMedia />
      {
        career == "" &&
        <LandingPage career={career} setCareer={setCareer} />
      }
      {
        career &&
        <PortfolioCreator portfolioButtons={portfolioButtons} setPortfolioButtons={setPortfolioButtons} />
      }

      <div id="portfolio-sections">
      {
        portfolioButtons.map((button) => {
          if (!button.included) return null

          switch (button.name) {
            case "About Me":
              return <AboutMe key={button.name} career={career} />

            case "Projects":
              return <Projects key={button.name} projects={projects} />

            case "Skills":
              return <Skills key={button.name} />

            case "Education":
              return <Education key={button.name} />

            case "Work Experience":
              return <WorkExperience key={button.name} />

            default:
              return null
          }
        })
      }
      </div>



    </div>
  )
}

export default App
