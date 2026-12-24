import Hero from "./components/section/hero"
import Navbar from "./components/Navbar"
import ProjectShow from "./components/section/ProjectShow"
import Featurecards from "./components/Featurecards"
import Skills from "./components/section/Skills"
import Contact from "./components/contact"
import Footer from "./components/Footer"
import { useSmoothScroll } from "./lib/useSmoothScroll"

function App() {
  useSmoothScroll()

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProjectShow />
        <Featurecards />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
