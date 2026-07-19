import { services } from '../data/travelData'

function Services() {
  return (
    <section className="services" id="rentals">
      <div className="section-heading"><div><p className="eyebrow">MORE WAYS TO ROAM</p><h2>Travel that fits your plans.</h2></div><a href="#tours">Explore all services <span>→</span></a></div>
      <div className="service-grid">
        {services.map((service) => <article className={`service-card ${service.className}`} id={service.id} key={service.title}><div className="service-icon">{service.icon}</div><p>{service.label}</p><h3>{service.title}</h3><span>{service.description}</span><button>{service.cta} →</button></article>)}
      </div>
    </section>
  )
}

export default Services
