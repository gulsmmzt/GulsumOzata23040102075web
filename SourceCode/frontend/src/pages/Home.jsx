import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <main className="home-page">
      {/* Merkezdeki Altın Kedi & Hilal Logosu */}
      <div className="home-logo-wrap">
        <div className="home-logo-glow" />
        <img
          src="/lunarcana-logo.png"
          alt="Lunarcana Mystical Crest"
          className="home-logo-img"
        />
      </div>

      {/* Ana Başlık ve Karşılama */}
      <span className="home-eyebrow">CELESTIAL TAROT & DIVINATION</span>
      <h1>LUNARCANA</h1>

      <div className="home-divider">
        <span className="divider-line" />
        <span className="divider-diamond" />
        <span className="divider-line" />
      </div>

      <p className="home-lead">
        Welcome to Lunarcana. Your mystical journey begins here.
      </p>

      {/* Ana Aksiyon Butonları */}
      <div className="home-actions">
        <button
          type="button"
          className="btn-gold-primary"
          onClick={() => navigate("/tarot-reading")}
        >
          Begin Your Reading ✦
        </button>
        <button
          type="button"
          className="btn-gold-outline"
          onClick={() => navigate("/tarot-library")}
        >
          Explore Tarot Library
        </button>
      </div>

      {/* Senin Mevcut Discover Section Bloğun */}
      <section className="home-sections">
        <h2>Discover Your Destiny</h2>
        <p>Explore the magic of tarot and the universe.</p>

        <div className="home-spreads">
          <div
            className="spread-item"
            onClick={() => navigate("/tarot-reading")}
          >
            <span className="spread-icon">☽</span>
            <h3>Daily Draw</h3>
            <p>A single-card oracle message for today&apos;s energy.</p>
          </div>

          <div
            className="spread-item"
            onClick={() => navigate("/tarot-reading")}
          >
            <span className="spread-icon">✧</span>
            <h3>Three-Card Spread</h3>
            <p>Unveil the threads of your Past, Present, and Future.</p>
          </div>

          <div
            className="spread-item"
            onClick={() => navigate("/cat-universe")}
          >
            <span className="spread-icon">☾</span>
            <h3>Cat Universe</h3>
            <p>Meet your mystical feline guides and cosmic lore.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;