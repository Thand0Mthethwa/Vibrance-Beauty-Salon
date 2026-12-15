import Navbar from './components/Navbar'
import Hero from './sections/Hero'

function App() {
  return (
    <div className="bg-cream">
      <Navbar />

      <main id="home">
        <Hero />
      </main>

      <div id="services" className="h-px scroll-mt-20" aria-hidden="true" />
      <div id="gallery" className="h-px scroll-mt-20" aria-hidden="true" />
      <div id="about" className="h-px scroll-mt-20" aria-hidden="true" />
      <div id="contact" className="h-px scroll-mt-20" aria-hidden="true" />
    </div>
  )
}

export default App
