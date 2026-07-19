export type RideType = 'One way' | 'Round trip' | 'Airport' | 'Hourly'

export interface Vehicle {
  name: string
  seats: number
  bags: number
  price: number
  eta: string
  accent: 'peach' | 'violet' | 'mint'
  icon: string
}

export interface Tour {
  place: string
  days: string
  price: string
  className: 'kashmir' | 'goa' | 'rajasthan'
  tag: string
}

export interface Service {
  id?: string
  className: 'airport' | 'drive' | 'corporate'
  icon: string
  label: string
  title: string
  description: string
  cta: string
}
