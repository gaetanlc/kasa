import { Link } from 'react-router-dom'
import logo from '../assets/LOGO.svg'

function Header() {
  return (
    <header>
      <Link to="/">
        <img src={logo} alt="Kasa logo" className="header-logo" />
      </Link>
      <nav>
        <Link to="/">Accueil</Link>
        <Link to="/apropos">A Propos</Link>
      </nav>
    </header>
  )
}

export default Header