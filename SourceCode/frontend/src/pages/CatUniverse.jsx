import React, { useState } from 'react';
import '../styles/CatUniverse.css';

const COMPANIONS = [
  {
    id: 'eclipse',
    name: 'Eclipse',
    role: 'Moon & Shadow Walker',
    element: 'Lunar Night',
    quote: 'Find your calm rhythm in the night with Tomy; every shadow whispers that light is near.'
  },
  {
    id: 'nebula',
    name: 'Nebula',
    role: 'Dreamweaver of Velvet Skies',
    element: 'Cosmic Mist',
    quote: 'Your intuition speaks louder than noise today—Tomy senses the exact same calm.'
  },
  {
    id: 'stardust',
    name: 'Stardust',
    role: 'Keeper of Tiny Miracles',
    element: 'Astral Spark',
    quote: 'Small steps spark the brightest constellations; move forward with patience just like Tomy.'
  }
];

export default function CatUniverse() {
  const [selectedCompanion, setSelectedCompanion] = useState(COMPANIONS[0]);
  const [guardianNoteOpen, setGuardianNoteOpen] = useState(false);

  return (
    <div className="cat-universe-page">
      <section className="guardian-hero">
        <span className="cat-kicker">LUNARCANA SANCTUARY</span>
        <h1 className="cat-main-title">Cat Universe</h1>
        <p className="cat-lead">
          Walk alongside Tomy, guardian of the night sky and crescent moon, and meet the mystical cats of Lunarcana.
        </p>

        <div className="guardian-card">
          <div className="guardian-badge">✦ GUARDIAN OF LUNARCANA — TOMY</div>
          <h2>Our Guardian Cat: Tomy</h2>
          <p className="guardian-desc">
            A mysterious little guardian named Tomy who guides you through your tarot journey, watching quietly under
            moonlight and revealing subtle clues behind every card.
          </p>
          <button
            type="button"
            className="guardian-btn"
            onClick={() => setGuardianNoteOpen((prev) => !prev)}
          >
            {guardianNoteOpen ? 'Hide Tomy’s Whisper' : 'Read Tomy’s Whisper ✦'}
          </button>

          {guardianNoteOpen && (
            <div className="guardian-whisper-box">
              &ldquo;I am Tomy—the cards only open the threshold; the intention you step across it with is always yours.&rdquo;
            </div>
          )}
        </div>
      </section>

      <div className="cat-divider">✦ ✦ ✦</div>

      <section className="companions-section">
        <h2 className="companions-heading">Magical Companions</h2>
        <p className="companions-sub">Discover the mystical cats of Tomy&apos;s universe.</p>

        <div className="companions-grid">
          {COMPANIONS.map((cat) => {
            const active = selectedCompanion.id === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                className={`companion-card ${active ? 'active' : ''}`}
                onClick={() => setSelectedCompanion(cat)}
              >
                <span className="companion-element">{cat.element}</span>
                <h3>{cat.name}</h3>
                <p className="companion-role">{cat.role}</p>
                <span className="companion-cta">{active ? 'Active Companion ✦' : 'Summon Message →'}</span>
              </button>
            );
          })}
        </div>

        {selectedCompanion && (
          <div className="companion-message-panel">
            <div className="companion-panel-top">
              <strong>{selectedCompanion.name}</strong>
              <span>{selectedCompanion.element}</span>
            </div>
            <p>&ldquo;{selectedCompanion.quote}&rdquo;</p>
          </div>
        )}
      </section>
    </div>
  );
}