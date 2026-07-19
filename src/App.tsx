import { useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

type RideType = 'One way' | 'Round trip' | 'Airport' | 'Hourly'

const vehicles = [
  { name: 'Mini', seats: 4, bags: 2, price: 1420, eta: '4 min', accent: 'peach', icon: '▰' },
  { name: 'Sedan', seats: 4, bags: 3, price: 1620, eta: '6 min', accent: 'violet', icon: '▰' },
  { name: 'SUV', seats: 6, bags: 4, price: 2140, eta: '8 min', accent: 'mint', icon: '▰' },
]

const tours = [
  { place: 'Kashmir', days: '6 days · 5 nights', price: '₹18,999', className: 'kashmir', tag: 'Bestseller' },
  { place: 'Goa', days: '4 days · 3 nights', price: '₹11,499', className: 'goa', tag: 'Beach escape' },
  { place: 'Rajasthan', days: '7 days · 6 nights', price: '₹22,999', className: 'rajasthan', tag: 'Heritage' },
]

function App() {
  const [rideType, setRideType] = useState<RideType>('One way')
  const [from, setFrom] = useState('Silvassa')
  const [to, setTo] = useState('Surat')
  const [searched, setSearched] = useState(false)
  const [selectedVehicle, setSelectedVehicle] = useState('Sedan')
  const [notice, setNotice] = useState('')

  function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSearched(true)
    setNotice('Great choice! Select a vehicle to continue your booking.')
  }

  function chooseVehicle(name: string) {
    setSelectedVehicle(name)
    setNotice(`${name} selected. Your estimated total is ready for checkout.`)
  }

  function swapLocations() {
    setFrom(to)
    setTo(from)
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Roamly home"><span>R</span> ROAMLY</a>
        <nav aria-label="Main navigation">
          <a href="#rides">Rides</a>
          <a href="#tours">Tour packages</a>
          <a href="#rentals">Self drive</a>
          <a href="#business">For business</a>
        </nav>
        <div className="header-actions">
          <button className="text-button">Help</button>
          <button className="login-button">Log in <span>→</span></button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">India, your way</p>
          <h1>Every journey starts with <em>Roamly.</em></h1>
          <p className="hero-description">Book comfortable intercity rides, airport transfers, self-drive cars, and unforgettable escapes—all in one place.</p>
          <div className="trust-row">
            <div className="avatars"><span>AK</span><span>RS</span><span>PM</span></div>
            <p><strong>4.9/5</strong> from 12,000+ travellers<br /><small>Trusted across India</small></p>
          </div>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="sun"></div><div className="cloud cloud-one"></div><div className="cloud cloud-two"></div>
          <div className="mountain mountain-back"></div><div className="mountain mountain-front"></div>
          <div className="road"></div><div className="car"><i></i><b></b><strong></strong></div>
          <div className="map-chip chip-one">📍 Pune</div><div className="map-chip chip-two">✦ 4.9 rated</div>
        </div>
      </section>

      <section className="booking-shell" id="rides" aria-label="Book a ride">
        <div className="booking-tabs" role="tablist" aria-label="Ride type">
          {(['One way', 'Round trip', 'Airport', 'Hourly'] as RideType[]).map((type) => (
            <button key={type} role="tab" aria-selected={rideType === type} className={rideType === type ? 'active' : ''} onClick={() => setRideType(type)}>
              <span>{type === 'One way' ? '↗' : type === 'Round trip' ? '↔' : type === 'Airport' ? '✈' : '◷'}</span>{type}
            </button>
          ))}
        </div>
        <form className="search-form" onSubmit={submitBooking}>
          <label><span className="pin green"></span><small>Pickup location</small><input aria-label="Pickup location" value={from} onChange={(event) => setFrom(event.target.value)} /></label>
          <button className="swap-button" type="button" onClick={swapLocations} aria-label="Swap locations">⇄</button>
          <label><span className="pin red"></span><small>Drop location</small><input aria-label="Drop location" value={to} onChange={(event) => setTo(event.target.value)} /></label>
          <label className="date-field"><span>▣</span><small>Travel date</small><input aria-label="Travel date" type="date" defaultValue="2026-07-26" /></label>
          <button className="search-button" type="submit">Search rides <span>→</span></button>
        </form>
        <p className="booking-note"><span>✦</span> Instant confirmation · No hidden charges · Free cancellation up to 24 hrs</p>
      </section>

      {searched && <section className="results" aria-live="polite">
        <div className="route-summary"><span className="route-line"><b></b><i></i></span><div><small>YOUR ROUTE</small><strong>{from} <span>→</span> {to}</strong><p>88 km · 1 hr 45 min · Includes all taxes, tolls extra</p></div><div className="green-quote">₹1,420 <small>starting fare</small></div></div>
        <div className="vehicle-grid">
          {vehicles.map((vehicle) => <article className={`vehicle-card ${selectedVehicle === vehicle.name ? 'selected' : ''}`} key={vehicle.name}>
            <div className={`vehicle-image ${vehicle.accent}`}><span>{vehicle.icon}</span><i></i><b></b></div>
            <div className="vehicle-title"><div><h3>{vehicle.name}</h3><p>AC · {vehicle.seats} seats · {vehicle.bags} bags</p></div><span className="arrival">{vehicle.eta}</span></div>
            <div className="vehicle-bottom"><strong>₹{vehicle.price.toLocaleString('en-IN')}</strong><button onClick={() => chooseVehicle(vehicle.name)}>{selectedVehicle === vehicle.name ? 'Selected' : 'Choose'}</button></div>
          </article>)}
        </div>
      </section>}

      {notice && <div className="toast" role="status">✓ {notice}<button onClick={() => setNotice('')} aria-label="Dismiss">×</button></div>}

      <section className="services" id="rentals">
        <div className="section-heading"><div><p className="eyebrow">MORE WAYS TO ROAM</p><h2>Travel that fits your plans.</h2></div><a href="#tours">Explore all services <span>→</span></a></div>
        <div className="service-grid">
          <article className="service-card airport"><div className="service-icon">✈</div><p>LAND & GO</p><h3>Airport transfers</h3><span>Fixed fares. Always on time.</span><button>Book a transfer →</button></article>
          <article className="service-card drive"><div className="service-icon">⌁</div><p>TAKE THE WHEEL</p><h3>Self-drive rentals</h3><span>Freedom, delivered to you.</span><button>Explore cars →</button></article>
          <article className="service-card corporate" id="business"><div className="service-icon">✦</div><p>TRAVEL SMARTER</p><h3>Roamly for business</h3><span>Simple travel for modern teams.</span><button>Learn more →</button></article>
        </div>
      </section>

      <section className="tour-section" id="tours">
        <div className="section-heading"><div><p className="eyebrow">CURATED ESCAPES</p><h2>Make memories, not spreadsheets.</h2></div><a href="#home">View all packages <span>→</span></a></div>
        <div className="tour-grid">
          {tours.map((tour) => <article className={`tour-card ${tour.className}`} key={tour.place}><div className="tour-overlay"></div><span className="tour-tag">{tour.tag}</span><div className="tour-content"><p>{tour.days}</p><h3>{tour.place}</h3><div><strong>{tour.price}</strong><span>per person</span><button aria-label={`View ${tour.place} package`}>→</button></div></div></article>)}
        </div>
      </section>

      <section className="app-banner"><div><p className="eyebrow">TRAVEL IN YOUR POCKET</p><h2>The road is calling.<br /><em>Answer anywhere.</em></h2><p>Plan, book, track and pay from the Roamly app.</p><div className="store-buttons"><button> <span>Download on the<br /><b>App Store</b></span></button><button>▶ <span>GET IT ON<br /><b>Google Play</b></span></button></div></div><div className="phone"><div className="phone-screen"><small>9:41</small><b>Good morning, Ananya</b><div className="screen-map"><span>📍</span></div><div className="screen-card">Where do you want to go?<br /><strong>Search destination</strong></div></div></div></section>

      <footer><a className="brand" href="#home"><span>R</span> ROAMLY</a><p>Better journeys, beautifully simple.</p><div><a href="#home">About</a><a href="#rides">Support</a><a href="#business">Partner with us</a></div><small>© 2026 Roamly Travel Technologies</small></footer>
    </main>
  )
}

export default App
