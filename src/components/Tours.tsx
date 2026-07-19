import { tours } from '../data/travelData'

function Tours() {
  return (
    <section className="tour-section" id="tours">
      <div className="section-heading"><div><p className="eyebrow">CURATED ESCAPES</p><h2>Make memories, not spreadsheets.</h2></div><a href="#home">View all packages <span>→</span></a></div>
      <div className="tour-grid">
        {tours.map((tour) => <article className={`tour-card ${tour.className}`} key={tour.place}><div className="tour-overlay"></div><span className="tour-tag">{tour.tag}</span><div className="tour-content"><p>{tour.days}</p><h3>{tour.place}</h3><div><strong>{tour.price}</strong><span>per person</span><button aria-label={`View ${tour.place} package`}>→</button></div></div></article>)}
      </div>
    </section>
  )
}

export default Tours
