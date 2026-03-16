import { useParams, Navigate } from "react-router-dom"
import logements from "../data/logements.json"
import Slideshow from "../components/slideshow"
import Collapse from "../components/collapse"

function Logement() {
  const { id } = useParams()
  const logement = logements.find((l) => l.id === id)

  if (!logement) {
    return <Navigate to="/erreur" />
  }

  const rating = parseInt(logement.rating)

  return (
    <main className="logement">
      <Slideshow pictures={logement.pictures} />

      <div className="logement__info">
        <div className="logement__info-left">
          <h1 className="logement__title">{logement.title}</h1>
          <p className="logement__location">{logement.location}</p>
          <div className="logement__tags">
            {logement.tags.map((tag) => (
              <span key={tag} className="logement__tag">{tag}</span>
            ))}
          </div>
        </div>

        <div className="logement__info-right">
          <div className="logement__host">
            <span className="logement__host-name">{logement.host.name}</span>
            <img src={logement.host.picture} alt={logement.host.name} className="logement__host-img" />
          </div>
          <div className="logement__stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star} className={star <= rating ? "star star--full" : "star star--empty"}>★</span>
            ))}
          </div>
        </div>
      </div>

      <div className="logement__collapses">
        <Collapse title="Description" content={logement.description} />
        <Collapse title="Équipements" content={
          <ul>{logement.equipments.map((e) => <li key={e}>{e}</li>)}</ul>
        } />
      </div>
    </main>
  )
}

export default Logement