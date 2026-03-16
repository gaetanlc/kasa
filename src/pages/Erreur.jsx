import { Link } from "react-router-dom"

function Erreur() {
  return (
    <main className="erreur">
      <h1 className="erreur__code">404</h1>
      <p className="erreur__message">Oups! La page que<br />vous demandez n'existe pas.</p>
      <Link to="/" className="erreur__link">Retourner sur la page d'accueil</Link>
    </main>
  )
}

export default Erreur