import { useState } from 'react'
import type { FormEvent } from 'react'
import type { RideType } from '../types/travel'

interface BookingWidgetProps {
  from: string
  to: string
  onFromChange: (value: string) => void
  onToChange: (value: string) => void
  onSearch: () => void
}

const rideTypes: RideType[] = ['One way', 'Round trip', 'Airport', 'Hourly']

function BookingWidget({ from, to, onFromChange, onToChange, onSearch }: BookingWidgetProps) {
  const [rideType, setRideType] = useState<RideType>('One way')
  const icons: Record<RideType, string> = { 'One way': '↗', 'Round trip': '↔', Airport: '✈', Hourly: '◷' }

  function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSearch()
  }

  function swapLocations() {
    onFromChange(to)
    onToChange(from)
  }

  return (
    <section className="booking-shell" id="rides" aria-label="Book a ride">
      <div className="booking-tabs" role="tablist" aria-label="Ride type">
        {rideTypes.map((type) => <button key={type} role="tab" aria-selected={rideType === type} className={rideType === type ? 'active' : ''} onClick={() => setRideType(type)}><span>{icons[type]}</span>{type}</button>)}
      </div>
      <form className="search-form" onSubmit={submitBooking}>
        <label><span className="pin green"></span><small>Pickup location</small><input aria-label="Pickup location" value={from} onChange={(event) => onFromChange(event.target.value)} /></label>
        <button className="swap-button" type="button" onClick={swapLocations} aria-label="Swap locations">⇄</button>
        <label><span className="pin red"></span><small>Drop location</small><input aria-label="Drop location" value={to} onChange={(event) => onToChange(event.target.value)} /></label>
        <label className="date-field"><span>▣</span><small>Travel date</small><input aria-label="Travel date" type="date" defaultValue="2026-07-26" /></label>
        <button className="search-button" type="submit">Search rides <span>→</span></button>
      </form>
      <p className="booking-note"><span>✦</span> Instant confirmation · No hidden charges · Free cancellation up to 24 hrs</p>
    </section>
  )
}

export default BookingWidget
