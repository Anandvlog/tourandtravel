function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="eyebrow">India, your way</p><h1>Every journey starts with <em>Roamly.</em></h1>
        <p className="hero-description">Book comfortable intercity rides, airport transfers, self-drive cars, and unforgettable escapes—all in one place.</p>
        <div className="trust-row"><div className="avatars"><span>AK</span><span>RS</span><span>PM</span></div><p><strong>4.9/5</strong> from 12,000+ travellers<br /><small>Trusted across India</small></p></div>
      </div>
      <div className="hero-art" aria-hidden="true"><div className="sun"></div><div className="cloud cloud-one"></div><div className="cloud cloud-two"></div><div className="mountain mountain-back"></div><div className="mountain mountain-front"></div><div className="road"></div><div className="car"><i></i><b></b><strong></strong></div><div className="map-chip chip-one">📍 Pune</div><div className="map-chip chip-two">✦ 4.9 rated</div></div>
    </section>
  )
}

export default Hero
