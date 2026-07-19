import { useState } from 'react'
import type { FormEvent } from 'react'

interface BookingCheckoutProps { from: string; to: string; vehicle: string; onClose: () => void; onConfirm: () => void }

function BookingCheckout({ from, to, vehicle, onClose, onConfirm }: BookingCheckoutProps) {
  const [payment, setPayment] = useState('UPI')
  const [error, setError] = useState('')
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    if (!String(data.get('passengerName')).trim() || !/^[6-9]\d{9}$/.test(String(data.get('mobile')).replace(/\s/g, ''))) { setError('Enter your name and a valid 10-digit mobile number to confirm.'); return }
    onConfirm()
  }
  return <section className="checkout-backdrop" role="dialog" aria-modal="true" aria-labelledby="checkout-title"><div className="checkout-card"><button className="checkout-close" onClick={onClose} aria-label="Close checkout">×</button><p className="eyebrow">SECURE CHECKOUT</p><h2 id="checkout-title">Confirm your ride</h2><div className="checkout-route"><span>●</span><div><strong>{from} → {to}</strong><small>88 km · 1 hr 45 min · {vehicle}</small></div><b>₹1,620</b></div><form onSubmit={submit} noValidate><label className="checkout-field">Passenger name<input name="passengerName" placeholder="Full name" onChange={() => setError('')} /></label><label className="checkout-field">Mobile number<input name="mobile" inputMode="numeric" placeholder="98765 43210" onChange={() => setError('')} /></label><label className="checkout-field">Pickup time<select name="time"><option>Now — within 15 minutes</option><option>Schedule for 08:00 AM</option><option>Schedule for 06:00 PM</option></select></label><div className="payment-title">Choose payment</div><div className="payment-options">{['UPI', 'Card', 'Cash'].map((option) => <button type="button" className={payment === option ? 'active' : ''} onClick={() => setPayment(option)} key={option}>{option === 'UPI' ? '◉' : option === 'Card' ? '▣' : '₹'} {option}</button>)}</div>{error && <p className="checkout-error">{error}</p>}<div className="fare-lines"><span>Ride fare <b>₹1,500</b></span><span>Taxes <b>₹120</b></span><span className="total">Total payable <b>₹1,620</b></span></div><button className="auth-submit" type="submit">Confirm & pay with {payment} <span>→</span></button><p className="checkout-note">Toll charges are paid separately by the customer.</p></form></div></section>
}

export default BookingCheckout
