import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Services from './sections/Services'

function App() {
  return (
    <div className="bg-cream">
      <Navbar />

      <main id="home">
        <Hero />
        <Services />
      </main>

      <div id="gallery" className="h-px scroll-mt-20" aria-hidden="true" />
      <div id="about" className="h-px scroll-mt-20" aria-hidden="true" />
      <div id="contact" className="h-px scroll-mt-20" aria-hidden="true" />
    </div>
  )
}

export default App
