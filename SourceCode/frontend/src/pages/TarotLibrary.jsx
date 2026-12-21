import React from 'react';
import '../styles/TarotLibrary.css';
import foolCard from '../assets/the-fool.png';

export default function TarotLibrary() {
  const dailyCard = {
    name: 'The Star',
    number: 'XVII',
    message: 'Trust the flow of the universe today. With Tomy beside you, light shines beyond the shadows.',
    horoscope: 'Sagittarius and Aquarius energy highlights spiritual renewal and fortunate openings.'
  };

  return (
    <div className="library-container">
      <section className="history-section">
        <div className="history-content">
          <span className="section-subtitle">MYSTICAL ORIGINS</span>
          <h1 className="library-title">A Brief History of Tarot</h1>
          <p className="history-text">
            Tarot emerged in late 14th-century Europe—most notably in Italy as Tarocchi—as an illustrated court card game.
            Over the 18th and 19th centuries, esoteric thinkers deepened its symbolism, transforming the deck into a mirror
            of human consciousness, archetypes, and inner wisdom.
          </p>
          <p className="history-text">
            Each card reflects life cycles, intuitive guidance, and personal growth. Guided by Tomy, tarot serves as a
            timeless lens for self-reflection rather than rigid fate.
          </p>
          <div className="history-quote">
            &ldquo;Tarot is not about seeing what is hidden outside; as Tomy whispers, it is about remembering what already lives within.&rdquo;
          </div>
        </div>

        <div className="fool-card-wrapper">
          <div className="card-frame">
            <img
              src={foolCard}
              alt="The Fool Tarot Card with Tomy"
              className="fool-card-img"
            />
            <div className="card-caption">The Fool (0) — First Step with Tomy</div>
          </div>
        </div>
      </section>

      <div className="divider-stars">✦ ✦ ✦</div>

      <section className="arcana-section">
        <h2 className="section-main-title">Explore the Arcana</h2>
        <p className="section-desc">The deck is divided into two distinct realms:</p>

        <div className="arcana-grid">
          <div className="arcana-card major">
            <div className="arcana-badge">22 CARDS</div>
            <h3>Major Arcana</h3>
            <p className="arcana-info">
              Represents major life milestones, karmic lessons, turning points, and universal archetypes.
              From The Fool (0) to The World (XXI), the Fool&apos;s Journey traces the evolution of the soul.
            </p>
            <button type="button" className="explore-btn">Explore Major Arcana ✦</button>
          </div>

          <div className="arcana-card minor">
            <div className="arcana-badge">56 CARDS</div>
            <h3>Minor Arcana</h3>
            <p className="arcana-info">
              Reflects everyday experiences, emotions, relationships, challenges, and practical choices across four suits:
              Wands (Fire), Cups (Water), Swords (Air), and Pentacles (Earth).
            </p>
            <button type="button" className="explore-btn">Explore Minor Arcana ✦</button>
          </div>
        </div>
      </section>

      <div className="divider-stars">✦ ✦ ✦</div>

      <section className="daily-insights-section">
        <h2 className="section-main-title">Daily Cosmic Guide</h2>
        <div className="insights-grid">
          <div className="insight-card">
            <div className="insight-icon">✨</div>
            <h4>Card of the Day</h4>
            <div className="insight-badge">{dailyCard.name} ({dailyCard.number})</div>
            <p className="insight-desc">
              This card brings hope, calm clarity, and creative renewal. With Tomy guiding your step, uncertainty gives way to direction.
            </p>
          </div>

          <div className="insight-card highlight">
            <div className="insight-icon">🌙</div>
            <h4>Today&apos;s Zodiac Meaning</h4>
            <div className="insight-badge">Astro-Tarot Alignment</div>
            <p className="insight-desc">
              {dailyCard.horoscope} Lunar phases favor trusting your intuition and focusing on meaningful goals.
            </p>
          </div>

          <div className="insight-card">
            <div className="insight-icon">🔮</div>
            <h4>Tomy&apos;s Daily Message for You</h4>
            <div className="insight-badge">Cosmic Guidance</div>
            <p className="insight-desc">
              &ldquo;{dailyCard.message}&rdquo; Release yesterday&apos;s weight and step calmly into the light ahead.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}