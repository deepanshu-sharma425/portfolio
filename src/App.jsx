import Hero from "./components/section/hero"
import Navbar from "./components/Navbar"
import ProjectShow from "./components/section/ProjectShow"
import Featurecards from "./components/Featurecards"
import Skills from "./components/section/Skills"
import Contact from "./components/contact"
function App() {
  return (
    <>
    <Navbar/>
    <Hero/>

    <ProjectShow/>
    <Featurecards/>
    <Skills/>
    <Contact/>
    </>
  )
}

export default App
