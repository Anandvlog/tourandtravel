import { useState } from 'react'
import './App.css'
import AuthPage from './components/AuthPage'
import AppBanner from './components/AppBanner'
import BookingWidget from './components/BookingWidget'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import RideResults from './components/RideResults'
import Services from './components/Services'
import Tours from './components/Tours'

function App() {
  const [showAuth, setShowAuth] = useState(false)
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login')
  const [userName, setUserName] = useState(() => localStorage.getItem('roamly-user') ?? '')
  const [from, setFrom] = useState('Silvassa')
  const [to, setTo] = useState('Surat')
  const [searched, setSearched] = useState(false)
  const [selectedVehicle, setSelectedVehicle] = useState('Sedan')
  const [notice, setNotice] = useState('')

  function searchRides() {
    setSearched(true)
    setNotice('Great choice! Select a vehicle to continue your booking.')
  }

  function chooseVehicle(name: string) {
    setSelectedVehicle(name)
    setNotice(`${name} selected. Your estimated total is ready for checkout.`)
  }

  function openLogin() {
    setAuthMode('login')
    setShowAuth(true)
  }

  function openRegister() {
    setAuthMode('register')
    setShowAuth(true)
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

  // Route guard: the travel experience is private until a user session exists.
  if (!userName || showAuth) {
    return <AuthPage initialMode={authMode} allowBack={Boolean(userName)} onBack={() => setShowAuth(false)} onAuthenticated={authenticate} />
  }

  return (
    <main>
      <Header userName={userName} onLogin={openLogin} onRegister={openRegister} onSignOut={signOut} />
      <Hero />
      <BookingWidget from={from} to={to} onFromChange={setFrom} onToChange={setTo} onSearch={searchRides} />
      {searched && <RideResults from={from} to={to} selectedVehicle={selectedVehicle} onChooseVehicle={chooseVehicle} />}
      {notice && <div className="toast" role="status">✓ {notice}<button onClick={() => setNotice('')} aria-label="Dismiss">×</button></div>}
      <Services />
      <Tours />
      <AppBanner />
      <Footer />
    </main>
  )
}

export default App
