import { bookingPlaceholderUrl, hero } from '../data/siteData'

function Hero() {
  function handleExploreServices(event) {
    event.preventDefault()
    const servicesSection = document.getElementById('services')

    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.history.replaceState(null, '', '#services')
    }
  }

  return (
    <section
      className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden bg-black"
      aria-label="Vibrance Beauty Salon introduction"
    >
      <img
        src={hero.imageUrl}
        alt={hero.imageAlt}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: hero.imagePosition }}
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,11,10,0.92)_0%,rgba(13,11,10,0.72)_48%,rgba(13,11,10,0.18)_100%)]"
        aria-hidden="true"
      />
      <div className="absolute inset-0 border-y border-gold/10" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-bold tracking-[0.32em] text-gold uppercase sm:text-sm">
            Beauty, elevated
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold leading-[1.08] text-cream sm:text-5xl md:text-6xl lg:text-7xl">
            {hero.heading}
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-champagne/90 sm:text-lg sm:leading-8">
            {hero.supportingText}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={bookingPlaceholderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm bg-gold px-7 py-4 text-center text-sm font-bold text-black transition-all hover:bg-champagne focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              aria-label="Book an appointment through WhatsApp"
            >
              Book Your Appointment
            </a>
            <a
              href="#services"
              onClick={handleExploreServices}
              className="rounded-sm border border-champagne/70 px-7 py-4 text-center text-sm font-bold text-cream transition-all hover:border-gold hover:bg-cream/10 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              Explore Our Services
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
