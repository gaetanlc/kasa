import logements from '../data/logements.json'
import Card from '../components/Card'
import Banner from '../components/Banner'

function Accueil() {
  return (
    <main>
      <Banner texte={<>Chez vous, <br />partout et ailleurs</>} />
      <div className="gallery">
        {logements.map((logement) => (
          <Card
            key={logement.id}
            id={logement.id}
            title={logement.title}
            cover={logement.cover}
          />
        ))}
      </div>
    </main>
  )
}

export default Accueil