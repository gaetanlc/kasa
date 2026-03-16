import { useState } from "react"

function Slideshow({ pictures }) {
  const [index, setIndex] = useState(0)

  const prev = () => setIndex(index === 0 ? pictures.length - 1 : index - 1)
  const next = () => setIndex(index === pictures.length - 1 ? 0 : index + 1)

  return (
    <div className="slideshow">
      <img src={pictures[index]} alt={`photo ${index + 1}`} className="slideshow__img" />
      {pictures.length > 1 && (
        <>
          <button className="slideshow__btn slideshow__btn--prev" onClick={prev}>‹</button>
          <button className="slideshow__btn slideshow__btn--next" onClick={next}>›</button>
          <span className="slideshow__counter">{index + 1}/{pictures.length}</span>
        </>
      )}
    </div>
  )
}

export default Slideshow