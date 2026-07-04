import ThreeBackground from './components/ThreeBackground'
import CursorGlow from './components/CursorGlow'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Features from './components/Features'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useScrollProgress } from './hooks/useScrollProgress'

export default function App() {
  const scrollRef = useScrollProgress()

  return (
    <>
      <ThreeBackground scrollRef={scrollRef} />
      <CursorGlow />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 2 }}>
        <Hero />
        <About />
        <Services />
        <Features />
        <Testimonials />
        <Contact />
      </main>
      <div style={{ position: 'relative', zIndex: 2 }}>
        <Footer />
      </div>
    </>
  )
}
