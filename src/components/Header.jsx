import { NavLink } from 'react-router-dom'
import logo from '../assets/logo.svg'

function Header() {
  return (
    <header>
      <NavLink to="/">
        <img src={logo} alt="Kasa logo" className="header-logo" />
      </NavLink>
      <nav>
        <NavLink to="/" end>Accueil</NavLink>
        <NavLink to="/apropos">A propos</NavLink>
      </nav>
    </header>
  )
}

export default Header