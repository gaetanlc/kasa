import { useState } from "react"

function Collapse({ title, content }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="collapse">
      <button className="collapse__header" onClick={() => setIsOpen(!isOpen)}>
        <span>{title}</span>
        <i className={`collapse__arrow material-icons ${isOpen ? "collapse__arrow--open" : ""}`}>arrow_back_ios</i>
      </button>
      {isOpen && (
        <div className="collapse__content">
          {content}
        </div>
      )}
    </div>
  )
}

export default Collapse