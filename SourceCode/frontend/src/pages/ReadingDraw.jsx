import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { interpretDrawnCards } from '../services/lunarcanaAi';
import { readingToParagraphs } from '../utils/formatReading';
import { getSession, getWallet, saveReading } from '../services/api';
import { TAROT_DECK_78 } from '../data/tarotDeck78';
import '../styles/ReadingDraw.css';

const DECK_SIZE = TAROT_DECK_78.length;

export default function ReadingDraw() {
  const location = useLocation();
  const navigate = useNavigate();

  const activeSession =
    location.state ||
    JSON.parse(localStorage.getItem('lunarcana_active_reading') || 'null') || {
      spread: {
        id: 'three',
        title: 'Three Card Reading',
        cardCount: 3,
        positions: ['Past', 'Present', 'Future']
      },
      seeker: {
        fullName: 'Seeker',
        topic: 'love',
        question: 'What guidance does the universe offer today?'
      }
    };

  const { spread, seeker } = activeSession;
  const requiredCount = spread.cardCount || 3;

  const [pickedIndices, setPickedIndices] = useState([]);
  const [animatingCard, setAnimatingCard] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // 2. aşama: kartların yorumlanması
  const [readingText, setReadingText] = useState('');
  const [readingLoading, setReadingLoading] = useState(false);
  const [readingError, setReadingError] = useState('');
  // Ücretin asıl kaynağı backend'dir (TarotReadingService); burada sadece gösteriliyor
  const SPREAD_COSTS = { single: 5, three: 12, seven: 25, celtic: 40 };
  const readingCost = SPREAD_COSTS[spread.id] ?? spread.coins ?? 0;

  const getCardOffset = (idx) => {
    const normalized = (idx - (DECK_SIZE - 1) / 2) / ((DECK_SIZE - 1) / 2);
    return {
      normalized,
      angle: normalized * 48,
      translateX: normalized * 510,
      translateY: Math.pow(normalized, 2) * 96
    };
  };

  const focusIndex = animatingCard !== null ? animatingCard : hoveredIndex;
  const focusNormalized =
    focusIndex !== null ? getCardOffset(focusIndex).normalized : 0;

  const handlePickCard = (deckIndex) => {
    if (animatingCard !== null) return;
    if (pickedIndices.includes(deckIndex)) return;
    if (pickedIndices.length >= requiredCount) return;

    setAnimatingCard(deckIndex);

    setTimeout(() => {
      setPickedIndices((prev) => [...prev, deckIndex]);
      setAnimatingCard(null);
    }, 650);
  };

  const handleResetDraw = () => {
    if (animatingCard !== null || readingLoading || readingText) return;
    setPickedIndices([]);
  };

  // Seçilen kartları Tomy'ye (Gemini) yorumlatır, okumayı backend'e kaydeder.
  // Coin, backend'de okuma kaydedilirken cüzdandan düşülür.
  const handleRevealReading = async () => {
    if (readingLoading || readingText) return;

    if (!getSession()?.token) {
      setReadingError('Please log in to receive your reading.');
      return;
    }

    setReadingError('');
    setReadingLoading(true);

    try {
      // Önce bakiye yeterli mi bakıyoruz (AI çağrısını boşuna yapmamak için)
      const wallet = await getWallet();
      if (wallet.balance < readingCost) {
        setReadingError(
          `This reading costs ${readingCost} Moon Coins, but you have ${wallet.balance}.`
        );
        return;
      }

      const drawnCards = pickedIndices.map((deckIndex, slotIdx) => ({
        position: spread.positions?.[slotIdx] || `Card ${slotIdx + 1}`,
        name: TAROT_DECK_78[deckIndex].name
      }));

      const text = await interpretDrawnCards({ spread, seeker, drawnCards });

      await saveReading({
        spreadId: spread.id,
        question: seeker.question,
        topic: seeker.topic,
        cards: drawnCards.map((c) => `${c.position}: ${c.name}`),
        interpretation: text
      });

      setReadingText(text);
    } catch (err) {
      setReadingError(err.message);
    } finally {
      setReadingLoading(false);
    }
  };

  const readingParagraphs = readingToParagraphs(readingText);

  const isComplete = pickedIndices.length === requiredCount;
  const focusedCard = focusIndex !== null ? TAROT_DECK_78[focusIndex] : null;
  const headAngleDeg = focusIndex !== null ? focusNormalized * 16 : 0;
  const headShiftPx = focusIndex !== null ? focusNormalized * 4.5 : 0;

  return (
    <div className="draw-stage-page">
      <div className="draw-stage-top">
        <span className="draw-kicker">
          {spread.title.toUpperCase()} • {seeker.topic?.toUpperCase()} • {DECK_SIZE} CARDS
        </span>
        <h1 className="draw-title">
          {isComplete
            ? 'Tomy Arranged Your Cards'
            : `Select ${requiredCount - pickedIndices.length} More ${
                requiredCount - pickedIndices.length === 1 ? 'Card' : 'Cards'
              }`}
        </h1>
        <p className="draw-question">&ldquo;{seeker.question}&rdquo;</p>
      </div>

      <div className="tomy-center-sanctuary">
        <div
          className={`tomy-oracle-orb ${focusIndex !== null ? 'head-active' : ''} ${
            animatingCard !== null ? 'casting' : ''
          }`}
          style={{
            '--head-angle': `${headAngleDeg.toFixed(1)}deg`,
            '--head-shift': `${headShiftPx.toFixed(1)}px`
          }}
        >
          <div className="tomy-living-rig">
            <div className="tomy-inner-aura" />

            <img
              src="/lunarcana-cat.png"
              alt="Tomy the Guardian Cat"
              className="tomy-center-img tomy-body-layer"
            />

            <div className="tomy-head-layer">
              <img
                src="/lunarcana-cat.png"
                alt=""
                aria-hidden="true"
                className="tomy-center-img tomy-head-cutout"
              />
              <span className="tomy-orb-eyelid left-eye" />
              <span className="tomy-orb-eyelid right-eye" />
            </div>

            <span className="tomy-orb-charm" />
          </div>
        </div>
        <div className="tomy-status-pill">
          {animatingCard !== null
            ? `✦ Tomy turns his head toward card #${animatingCard + 1}...`
            : focusedCard
            ? `✦ Tomy turns his head to card #${focusedCard.id}`
            : isComplete
            ? '✦ All cards have been drawn and aligned'
            : '✦ Hover or tap a card from the 78-card arc below'}
        </div>
      </div>

      <div className="oval-arc-wrapper">
        <div className="oval-arc-deck">
          {TAROT_DECK_78.map((card, idx) => {
            const { angle, translateX, translateY } = getCardOffset(idx);
            const isPicked = pickedIndices.includes(idx);
            const isBeingPulled = animatingCard === idx;
            const isHovered = hoveredIndex === idx;

            const liftY = isBeingPulled
              ? translateY - 24
              : isHovered
              ? translateY - 14
              : translateY;
            const scaleVal = isBeingPulled ? 1.08 : isHovered ? 1.06 : 1;

            return (
              <button
                key={card.id}
                type="button"
                disabled={isPicked || isComplete || animatingCard !== null}
                className={`arc-tarot-card ${isPicked ? 'picked' : ''} ${
                  isBeingPulled ? 'focus-selected' : ''
                } ${isHovered ? 'focus-hovered' : ''}`}
                style={{
                  transform: `translate(${translateX}px, ${liftY}px) rotate(${angle}deg) scale(${scaleVal})`
                }}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() =>
                  setHoveredIndex((prev) => (prev === idx ? null : prev))
                }
                onFocus={() => setHoveredIndex(idx)}
                onBlur={() =>
                  setHoveredIndex((prev) => (prev === idx ? null : prev))
                }
                onClick={() => handlePickCard(idx)}
                aria-label={`Tarot card ${card.id}`}
              >
                <div className="arc-card-back">
                  <span className="arc-card-emblem">☽✦☾</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="arranged-slots-section">
        <div className="arranged-slots-header">
          <span>ARRANGED SPREAD ({pickedIndices.length}/{requiredCount})</span>
          {pickedIndices.length > 0 && (
            <button type="button" className="reset-draw-btn" onClick={handleResetDraw}>
              Reset Selection
            </button>
          )}
        </div>

        <div className="arranged-slots-grid">
          {(spread.positions || []).map((posLabel, slotIdx) => {
            const cardIndex = pickedIndices[slotIdx];
            const cardObj = cardIndex !== undefined ? TAROT_DECK_78[cardIndex] : null;

            return (
              <div
                key={`${posLabel}-${slotIdx}`}
                className={`arranged-slot-card ${cardObj ? 'filled' : ''}`}
              >
                <span className="arranged-slot-num">0{slotIdx + 1}</span>
                <strong className="arranged-slot-pos">{posLabel}</strong>
                {cardObj ? (
                  <div className="placed-mini-card">
                    <span>✦ {cardObj.name}</span>
                    <small>{cardObj.arcana}</small>
                  </div>
                ) : (
                  <div className="empty-mini-slot">Waiting for card...</div>
                )}
              </div>
            );
          })}
        </div>

        <div className="draw-bottom-bar">
          <button
            type="button"
            className="draw-back-btn"
            onClick={() => navigate('/tarot-reading/prepare')}
          >
            ← Edit Details
          </button>

          {isComplete && !readingText && (
            <button
              type="button"
              className="reveal-ready-btn"
              onClick={handleRevealReading}
              disabled={readingLoading}
            >
              {readingLoading
                ? 'Tomy is reading your cards...'
                : `Reveal My Reading (${readingCost} Moon Coins) ✦`}
            </button>
          )}
        </div>

        {readingError && (
          <div className="reading-error-box">
            {readingError}{' '}
            <button type="button" onClick={() => navigate('/moon-coins')}>
              Get Moon Coins →
            </button>
          </div>
        )}
      </div>

      {readingText && (
        <section className="reading-result-panel">
          <span className="draw-kicker">STAGE 2 • TOMY&apos;S INTERPRETATION</span>
          <h2 className="reading-result-title">Your {spread.title}</h2>
          <p className="reading-result-question">&ldquo;{seeker.question}&rdquo;</p>

          <div className="reading-result-cards">
            {pickedIndices.map((deckIndex, slotIdx) => (
              <div key={deckIndex} className="reading-result-chip">
                <small>{spread.positions?.[slotIdx]}</small>
                <strong>{TAROT_DECK_78[deckIndex].name}</strong>
              </div>
            ))}
          </div>

          <div className="reading-result-text">
            {readingParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="draw-bottom-bar">
            <button type="button" className="draw-back-btn" onClick={() => navigate('/tarot-reading')}>
              ✦ New Reading
            </button>
            <button type="button" className="reveal-ready-btn" onClick={() => navigate('/my-history')}>
              View in My History →
            </button>
          </div>
        </section>
      )}
    </div>
  );
}