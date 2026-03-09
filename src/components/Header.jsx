import { Link } from 'react-router-dom'

function Header() {
  return (
    <header>
      <Link to="/">Kasa</Link>
      <nav>
        <Link to="/">Accueil</Link>
        <Link to="/apropos">A Propos</Link>
      </nav>
    </header>
  )
}

export default Header