interface HeaderProps {
  userName: string
  onLogin: () => void
  onRegister: () => void
  onSignOut: () => void
}

function Header({ userName, onLogin, onRegister, onSignOut }: HeaderProps) {
  return (
    <header className="topbar">
      <a className="brand" href="#home" aria-label="Roamly home"><span>R</span> ROAMLY</a>
      <nav aria-label="Main navigation">
        <a href="#rides">Rides</a><a href="#tours">Tour packages</a><a href="#rentals">Self drive</a><a href="#dashboard">My trips</a><a href="#business">For business</a>
      </nav>
      <div className="header-actions">
        <button className="text-button">Help</button>
        {userName ? <div className="user-menu"><span className="user-avatar">{userName.charAt(0).toUpperCase()}</span><span className="user-name">Hi, {userName.split(' ')[0]}</span><button className="sign-out" onClick={onSignOut}>Sign out</button></div> : <><button className="signup-button" onClick={onRegister}>Sign up</button><button className="login-button" onClick={onLogin}>Log in <span>→</span></button></>}
      </div>
    </header>
  )
}

export default Header
