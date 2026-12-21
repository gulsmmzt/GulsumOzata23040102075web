import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/TarotReading.css';

const SPREADS = [
  {
    id: 'single',
    title: 'Single Card',
    subtitle: 'One card, one message with Tomy.',
    coins: 5,
    cardCount: 1,
    positions: ['Core Message of the Day']
  },
  {
    id: 'three',
    title: 'Three Card Reading',
    subtitle: 'Past, present and future.',
    coins: 12,
    cardCount: 3,
    positions: ['Past', 'Present', 'Future']
  },
  {
    id: 'seven',
    title: 'Seven Card Reading',
    subtitle: 'A deeper journey into your destiny.',
    coins: 25,
    cardCount: 7,
    positions: ['Self', 'Hidden Influence', 'Guidance', 'Environment', 'Hopes & Fears', 'Inner Voice', 'Outcome']
  },
  {
    id: 'celtic',
    title: 'Celtic Cross',
    subtitle: 'A detailed tarot experience.',
    coins: 40,
    cardCount: 10,
    positions: [
      'Present Situation',
      'Challenge',
      'Subconscious Root',
      'Recent Past',
      'Crown / Goal',
      'Near Future',
      'Your Attitude',
      'External Influences',
      'Hopes & Fears',
      'Likely Outcome'
    ]
  }
];

export default function TarotReading() {
  const navigate = useNavigate();

  const handleSelectSpread = (spread) => {
    localStorage.setItem('lunarcana_selected_spread', JSON.stringify(spread));
    navigate('/tarot-reading/prepare', { state: { spread } });
  };

  return (
    <div className="reading-page">
      <div className="reading-header">
        <span className="reading-kicker">LUNARCANA DIVINATION</span>
        <h1 className="reading-title">Choose Your Destiny</h1>
        <p className="reading-subtitle">Let Tomy and the universe guide your cards.</p>
      </div>

      <div className="spreads-grid">
        {SPREADS.map((spread) => (
          <button
            key={spread.id}
            type="button"
            className="spread-card"
            onClick={() => handleSelectSpread(spread)}
          >
            <div className="spread-card-top">
              <span className="spread-count">
                {spread.cardCount} {spread.cardCount === 1 ? 'Card' : 'Cards'}
              </span>
              <span className="spread-coins">✦ {spread.coins} Moon Coins</span>
            </div>
            <h2 className="spread-name">{spread.title}</h2>
            <p className="spread-desc">{spread.subtitle}</p>
            <span className="spread-action">Select Spread →</span>
          </button>
        ))}
      </div>
    </div>
  );
}