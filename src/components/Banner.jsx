import bannerImg from '../assets/banner.png'

function Banner({ texte, image }) {
  const bg = image || bannerImg

  return (
    <div className="banner" style={{ backgroundImage: `url(${bg})` }}>
      {texte && <p>{texte}</p>}
    </div>
  )
}

export default Banner