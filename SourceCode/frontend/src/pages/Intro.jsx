
import { Link } from "react-router-dom"
import "../styles/Intro.css"

function Intro() {
  return (
    <main className="intro-page">
      <img
        src="/lunarcana-logo.png"
        alt="Lunarcana Logo"
        className="intro-logo"
      />

      <h1>LUNARCANA</h1>

      <p>Where the moon whispers, the cards reveal.</p>

      <Link to="/home">
        <button className="intro-button">
          ENTER THE UNIVERSE
        </button>
      </Link>
    </main>
  )
}

export default Intro
