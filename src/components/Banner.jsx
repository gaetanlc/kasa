import bannerImg from '../assets/banner.jpg'

function Banner({ texte }) {
  return (
    <div className="banner" style={{ backgroundImage: `url(${bannerImg})` }}>
      {texte && <p>{texte}</p>}
    </div>
  )
}

export default Banner