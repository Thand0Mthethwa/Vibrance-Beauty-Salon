import { bookingPlaceholderUrl, services } from '../data/siteData'

function ServiceCard({ service }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-champagne/70 bg-black shadow-[0_18px_45px_rgba(13,11,10,0.08)] transition-transform duration-300 hover:-translate-y-1">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={service.imageUrl}
          alt={service.imageAlt}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          loading="lazy"
        />
      </div>

      <div className="flex min-h-64 flex-col px-6 py-7 sm:px-7">
        <div className="mb-4 h-px w-12 bg-gold" aria-hidden="true" />
        <h3 className="text-2xl font-semibold text-cream">{service.name}</h3>
        <p className="mt-3 leading-7 text-champagne/80">{service.description}</p>

        <a
          href={bookingPlaceholderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-gold transition-colors hover:text-champagne focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          aria-label={`Book ${service.name} through WhatsApp`}
        >
          Book This Service
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  )
}

function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-20 bg-cream px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl md:mb-16">
          <p className="mb-4 text-xs font-bold tracking-[0.32em] text-gold uppercase sm:text-sm">
            Demonstration services
          </p>
          <h2
            id="services-heading"
            className="text-4xl font-semibold leading-tight text-black sm:text-5xl"
          >
            Beauty Services, Designed Around You.
          </h2>
          <p className="mt-5 text-base leading-7 text-charcoal/80 sm:text-lg">
            Discover beauty experiences created to help you look good, feel
            confident and express your individual style.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.name} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
