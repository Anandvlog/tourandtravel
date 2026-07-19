import { useState } from 'react'

const cars = [{ name: 'Tata Nexon EV', type: 'Automatic · 5 seats', rate: '₹2,499', tone: 'electric', badge: 'Electric' }, { name: 'Mahindra Thar', type: 'Manual · 4 seats', rate: '₹3,199', tone: 'thar', badge: 'Adventure' }, { name: 'Hyundai Creta', type: 'Automatic · 5 seats', rate: '₹2,799', tone: 'creta', badge: 'Popular' }]

function SelfDriveCatalog() {
  const [notice, setNotice] = useState('')
  return <section className="self-drive" id="rentals"><div className="section-heading"><div><p className="eyebrow">DRIVE ON YOUR TERMS</p><h2>Choose the keys. Make the plan.</h2></div><span className="section-caption">Daily · Weekly · Monthly rentals</span></div><div className="rental-grid">{cars.map((car) => <article className="rental-card" key={car.name}><div className={`rental-art ${car.tone}`}><span>{car.badge}</span><i></i><b></b><strong></strong></div><div className="rental-copy"><h3>{car.name}</h3><p>{car.type} · Unlimited kms available</p><div><strong>{car.rate}<small>/day</small></strong><button onClick={() => setNotice(`${car.name} reserved for document verification.`)}>Reserve →</button></div></div></article>)}</div><p className="rental-note">{notice || 'Self-drive verification: Driving licence, Government ID, mobile verification, and refundable security deposit.'}</p></section>
}

export default SelfDriveCatalog
