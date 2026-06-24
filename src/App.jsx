import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Metrics from './components/Metrics'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Footer from './components/Footer'
import PageEffects from './components/PageEffects'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PageEffects />
      <Navbar />
      <main>
        <Hero />
        <Metrics />
        <Experience />
        <Skills />
        <Projects />
        <Education />
      </main>
      <Footer />
    </MotionConfig>
  )
}
