function Header() {
  return (
    <header className="topbar">
      <a className="brand" href="#home" aria-label="Roamly home"><span>R</span> ROAMLY</a>
      <nav aria-label="Main navigation">
        <a href="#rides">Rides</a><a href="#tours">Tour packages</a><a href="#rentals">Self drive</a><a href="#business">For business</a>
      </nav>
      <div className="header-actions"><button className="text-button">Help</button><button className="login-button">Log in <span>→</span></button></div>
    </header>
  )
}

export default Header
