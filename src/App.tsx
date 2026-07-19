import { useState } from 'react'
import './App.css'
import './responsive.css'
import AppBanner from './components/AppBanner'
import AuthPage from './components/AuthPage'
import BookingCheckout from './components/BookingCheckout'
import BookingWidget from './components/BookingWidget'
import CustomerDashboard from './components/CustomerDashboard'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import OperationsHub from './components/OperationsHub'
import RideResults from './components/RideResults'
import SelfDriveCatalog from './components/SelfDriveCatalog'
import Services from './components/Services'
import Tours from './components/Tours'
import TripPlanner from './components/TripPlanner'

function App() {
  const [showAuth, setShowAuth] = useState(false)
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login')
  const [userName, setUserName] = useState(() => localStorage.getItem('roamly-user') ?? '')
  const [from, setFrom] = useState('Silvassa')
  const [to, setTo] = useState('Surat')
  const [searched, setSearched] = useState(false)
  const [selectedVehicle, setSelectedVehicle] = useState('Sedan')
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [bookingConfirmed, setBookingConfirmed] = useState(false)
  const [notice, setNotice] = useState('')

  function searchRides() {
    setSearched(true)
    setNotice('Great choice! Select a vehicle to continue your booking.')
  }

  function chooseVehicle(name: string) {
    setSelectedVehicle(name)
    setCheckoutOpen(false)
    setNotice(`${name} selected. Your estimated total is ready for checkout.`)
  }

  function confirmBooking() {
    setBookingConfirmed(true)
    setCheckoutOpen(false)
    setNotice('Booking confirmed! Your driver details will be shared before pickup.')
  }

  function authenticate(name: string) {
    localStorage.setItem('roamly-user', name)
    setUserName(name)
    setShowAuth(false)
  }

  function signOut() {
    localStorage.removeItem('roamly-user')
    setUserName('')
    setNotice('You have been signed out safely.')
  }

  if (!userName || showAuth) {
    return <AuthPage initialMode={authMode} allowBack={Boolean(userName)} onBack={() => setShowAuth(false)} onAuthenticated={authenticate} />
  }

  return <main>
    <Header userName={userName} onLogin={() => { setAuthMode('login'); setShowAuth(true) }} onRegister={() => { setAuthMode('register'); setShowAuth(true) }} onSignOut={signOut} />
    <Hero />
    <BookingWidget from={from} to={to} onFromChange={setFrom} onToChange={setTo} onSearch={searchRides} />
    {searched && <RideResults from={from} to={to} selectedVehicle={selectedVehicle} onChooseVehicle={chooseVehicle} onContinue={() => setCheckoutOpen(true)} />}
    {checkoutOpen && <BookingCheckout from={from} to={to} vehicle={selectedVehicle} onClose={() => setCheckoutOpen(false)} onConfirm={confirmBooking} />}
    {notice && <div className="toast" role="status">✓ {notice}<button onClick={() => setNotice('')} aria-label="Dismiss">×</button></div>}
    <Services />
    <SelfDriveCatalog />
    <TripPlanner />
    <Tours />
    <CustomerDashboard userName={userName} bookingConfirmed={bookingConfirmed} />
    <OperationsHub />
    <AppBanner />
    <Footer />
  </main>
}

export default App
