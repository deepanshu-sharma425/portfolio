import Hero from "./components/section/hero"
import Navbar from "./components/Navbar"
import ProjectShow from "./components/section/ProjectShow"
import Featurecards from "./components/Featurecards"
import Skills from "./components/section/Skills"
import Contact from "./components/contact"
import Footer from "./components/Footer"
function App() {
  return (
    <>
    <Navbar/>
    <Hero/>
    <ProjectShow/>
    <Featurecards/>
    <Skills/>
    <Contact/>
    <Footer/>
    </>
  )
}

export default App
