import { vehicles } from '../data/travelData'

interface RideResultsProps {
  from: string
  to: string
  selectedVehicle: string
  onChooseVehicle: (name: string) => void
  onContinue: () => void
}

function RideResults({ from, to, selectedVehicle, onChooseVehicle, onContinue }: RideResultsProps) {
  return (
    <section className="results" aria-live="polite">
      <div className="route-summary"><span className="route-line"><b></b><i></i></span><div><small>YOUR ROUTE</small><strong>{from} <span>→</span> {to}</strong><p>88 km · 1 hr 45 min · Includes all taxes, tolls extra</p></div><div className="green-quote">₹1,420 <small>starting fare</small></div></div>
      <div className="vehicle-grid">
        {vehicles.map((vehicle) => <article className={`vehicle-card ${selectedVehicle === vehicle.name ? 'selected' : ''}`} key={vehicle.name}>
          <div className={`vehicle-image ${vehicle.accent}`}><span>{vehicle.icon}</span><i></i><b></b></div>
          <div className="vehicle-title"><div><h3>{vehicle.name}</h3><p>AC · {vehicle.seats} seats · {vehicle.bags} bags</p></div><span className="arrival">{vehicle.eta}</span></div>
          <div className="vehicle-bottom"><strong>₹{vehicle.price.toLocaleString('en-IN')}</strong><button onClick={() => onChooseVehicle(vehicle.name)}>{selectedVehicle === vehicle.name ? 'Selected' : 'Choose'}</button></div>
        </article>)}
      </div>
      <button className="continue-booking" onClick={onContinue}>Continue with {selectedVehicle} <span>→</span></button>
    </section>
  )
}

export default RideResults
