import type { Service, Tour, Vehicle } from '../types/travel'

export const vehicles: Vehicle[] = [
  { name: 'Mini', seats: 4, bags: 2, price: 1420, eta: '4 min', accent: 'peach', icon: '▰' },
  { name: 'Sedan', seats: 4, bags: 3, price: 1620, eta: '6 min', accent: 'violet', icon: '▰' },
  { name: 'SUV', seats: 6, bags: 4, price: 2140, eta: '8 min', accent: 'mint', icon: '▰' },
]

export const tours: Tour[] = [
  { place: 'Kashmir', days: '6 days · 5 nights', price: '₹18,999', className: 'kashmir', tag: 'Bestseller' },
  { place: 'Goa', days: '4 days · 3 nights', price: '₹11,499', className: 'goa', tag: 'Beach escape' },
  { place: 'Rajasthan', days: '7 days · 6 nights', price: '₹22,999', className: 'rajasthan', tag: 'Heritage' },
]

export const services: Service[] = [
  { id: undefined, className: 'airport', icon: '✈', label: 'LAND & GO', title: 'Airport transfers', description: 'Fixed fares. Always on time.', cta: 'Book a transfer' },
  { id: undefined, className: 'drive', icon: '⌁', label: 'TAKE THE WHEEL', title: 'Self-drive rentals', description: 'Freedom, delivered to you.', cta: 'Explore cars' },
  { id: 'business', className: 'corporate', icon: '✦', label: 'TRAVEL SMARTER', title: 'Roamly for business', description: 'Simple travel for modern teams.', cta: 'Learn more' },
]
