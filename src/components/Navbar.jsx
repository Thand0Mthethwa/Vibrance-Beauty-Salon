import { useEffect, useState } from 'react'
import { bookingPlaceholderUrl, salon } from '../data/siteData'

const navigationLinks = [
  { label: 'Home', sectionId: 'home' },
  { label: 'Services', sectionId: 'services' },
  { label: 'Gallery', sectionId: 'gallery' },
  { label: 'About', sectionId: 'about' },
  { label: 'Contact', sectionId: 'contact' },
]

function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId)

  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.history.replaceState(null, '', `#${sectionId}`)
  }
}

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [])

  function handleLinkClick(event, sectionId) {
    event.preventDefault()
    setIsMenuOpen(false)
    scrollToSection(sectionId)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/95 text-cream backdrop-blur-md">
      <nav
        className="mx-auto flex min-h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12"
        aria-label="Main navigation"
      >
        <a
          href="#home"
          onClick={(event) => handleLinkClick(event, 'home')}
          className="text-left font-semibold leading-tight tracking-[0.14em] transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <span className="block text-base sm:text-lg">{salon.name}</span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navigationLinks.map((link) => (
            <a
              key={link.sectionId}
              href={`#${link.sectionId}`}
              onClick={(event) => handleLinkClick(event, link.sectionId)}
              className="text-sm font-medium transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href={bookingPlaceholderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-sm bg-gold px-5 py-3 text-sm font-bold text-black transition-all hover:bg-champagne focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold lg:inline-flex"
          aria-label="Book an appointment through WhatsApp"
        >
          Book Appointment
        </a>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-sm border border-champagne/40 transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold lg:hidden"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          <span className="relative block h-5 w-6" aria-hidden="true">
            <span
              className={`absolute left-0 top-1 h-0.5 w-6 bg-current transition-transform ${
                isMenuOpen ? 'translate-y-1.5 rotate-45' : ''
              }`}
            />
            <span
              className={`absolute left-0 top-2.5 h-0.5 w-6 bg-current transition-opacity ${
                isMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute left-0 top-4 h-0.5 w-6 bg-current transition-transform ${
                isMenuOpen ? '-translate-y-1.5 -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </nav>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-white/10 bg-black px-5 py-5 sm:px-8 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col">
            {navigationLinks.map((link) => (
              <a
                key={link.sectionId}
                href={`#${link.sectionId}`}
                onClick={(event) => handleLinkClick(event, link.sectionId)}
                className="border-b border-white/10 py-3 text-base font-medium transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                {link.label}
              </a>
            ))}
            <a
              href={bookingPlaceholderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 rounded-sm bg-gold px-5 py-3 text-center text-sm font-bold text-black transition-colors hover:bg-champagne focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              aria-label="Book an appointment through WhatsApp"
            >
              Book Appointment
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
