import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { validateSeekerInputs } from '../services/lunarcanaAi';
import { getProfile, getSession } from '../services/api';
import '../styles/ReadingPrepare.css';

const TOPICS = [
  { id: 'career', label: 'Career', icon: '✦' },
  { id: 'money', label: 'Money', icon: '◈' },
  { id: 'education', label: 'Education', icon: '✧' },
  { id: 'love', label: 'Love', icon: '☾' }
];

export default function ReadingPrepare() {
  const location = useLocation();
  const navigate = useNavigate();

  const spread =
    location.state?.spread ||
    JSON.parse(localStorage.getItem('lunarcana_selected_spread') || 'null') || {
      id: 'three',
      title: 'Three Card Reading',
      subtitle: 'Past, present and future.',
      coins: 12,
      cardCount: 3,
      positions: ['Past', 'Present', 'Future']
    };

  const [fullName, setFullName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [birthPlace, setBirthPlace] = useState('');
  const [relationshipStatus, setRelationshipStatus] = useState('Single');
  const [aiConsent, setAiConsent] = useState(false);
  const isLoggedIn = Boolean(getSession()?.token);

  // Giriş yapılmışsa formu hesap bilgileriyle doldur (GET /api/account/profile)
  useEffect(() => {
    if (!isLoggedIn) return;
    getProfile()
      .then((p) => {
        setFullName((v) => v || p.username || '');
        setBirthDate((v) => v || p.birthDate || '');
        setBirthTime((v) => v || p.birthTime || '');
        if (p.relationshipStatus) setRelationshipStatus(p.relationshipStatus);
      })
      .catch(() => {});
  }, [isLoggedIn]);
  const [topic, setTopic] = useState('love');
  const [extraNotes, setExtraNotes] = useState('');
  const [question, setQuestion] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [validating, setValidating] = useState(false);

  const handleEnterSession = async (e) => {
    e.preventDefault();
    if (validating) return;

    if (!fullName.trim() || !birthDate || !birthPlace.trim() || !question.trim()) {
      setErrorMsg('Please fill in your name, birth date, birth place, and your question before entering.');
      return;
    }

    if (!isLoggedIn) {
      setErrorMsg('Please log in first: your reading is saved to your account and paid with Moon Coins.');
      return;
    }

    if (!aiConsent) {
      setErrorMsg('Please give your consent for the AI interpretation to continue.');
      return;
    }

    setErrorMsg('');
    setValidating(true);

    const check = await validateSeekerInputs({
      fullName: fullName.trim(),
      birthPlace: birthPlace.trim(),
      question: question.trim()
    });

    setValidating(false);

    if (!check.valid) {
      setErrorMsg(check.reason || 'Please enter real, meaningful details before continuing.');
      return;
    }

    const sessionPayload = {
      spread,
      seeker: {
        fullName: fullName.trim(),
        birthDate,
        birthTime,
        birthPlace: birthPlace.trim(),
        relationshipStatus,
        topic,
        extraNotes: extraNotes.trim(),
        question: question.trim()
      }
    };

    localStorage.setItem('lunarcana_active_reading', JSON.stringify(sessionPayload));
    navigate('/tarot-reading/draw', { state: sessionPayload });
  };

  return (
    <div className="prepare-page">
      <div className="prepare-header">
        <span className="prepare-kicker">
          {spread.title.toUpperCase()} • {spread.cardCount} {spread.cardCount === 1 ? 'CARD' : 'CARDS'}
        </span>
        <h1 className="prepare-title">Set Your Intention with Tomy</h1>
        <p className="prepare-subtitle">
          Complete the steps below so Tomy can align the deck with your energy and question.
        </p>
      </div>

      <div className="prepare-instructions-card">
        <div className="instructions-badge">✦ BEFORE YOU DRAW</div>
        <h2>What You Need to Do</h2>
        <div className="instructions-steps">
          <div className="step-pill">
            <span>01</span>
            <p>Enter your birth details and personal context accurately.</p>
          </div>
          <div className="step-pill">
            <span>02</span>
            <p>Choose one of the four core focus areas: Career, Money, Education, or Love.</p>
          </div>
          <div className="step-pill">
            <span>03</span>
            <p>Write a clear, sincere question and press Enter to meet Tomy at the table.</p>
          </div>
        </div>
      </div>

      <form className="prepare-form-card" onSubmit={handleEnterSession}>
        <div className="form-section-block">
          <span className="block-eyebrow">STEP 1 — SEEKER DETAILS</span>
          <div className="prepare-grid-two">
            <label className="prep-field">
              <span>Full Name *</span>
              <input
                type="text"
                placeholder="Gulsum Ozata"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </label>

            <label className="prep-field">
              <span>Relationship Status *</span>
              <select
                value={relationshipStatus}
                onChange={(e) => setRelationshipStatus(e.target.value)}
              >
                <option value="Single">Single</option>
                <option value="In a Relationship">In a Relationship</option>
                <option value="Engaged">Engaged</option>
                <option value="Married">Married</option>
                <option value="It's Complicated">It&apos;s Complicated</option>
              </select>
            </label>
          </div>

          <div className="prepare-grid-three">
            <label className="prep-field">
              <span>Birth Date *</span>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                required
              />
            </label>

            <label className="prep-field">
              <span>Birth Time</span>
              <input
                type="time"
                value={birthTime}
                onChange={(e) => setBirthTime(e.target.value)}
              />
            </label>

            <label className="prep-field">
              <span>Birth Place *</span>
              <input
                type="text"
                placeholder="Istanbul, Turkiye"
                value={birthPlace}
                onChange={(e) => setBirthPlace(e.target.value)}
                required
              />
            </label>
          </div>
        </div>

        <div className="form-section-block">
          <span className="block-eyebrow">STEP 2 — FOCUS TOPIC (4 REALMS)</span>
          <div className="topics-row">
            {TOPICS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`topic-choice-btn ${topic === item.id ? 'active' : ''}`}
                onClick={() => setTopic(item.id)}
              >
                <span className="topic-icon">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="form-section-block">
          <span className="block-eyebrow">STEP 3 — ADDITIONAL DETAILS & YOUR QUESTION</span>
          <label className="prep-field">
            <span>Other Necessary Details (Optional)</span>
            <input
              type="text"
              placeholder="Any background details Tomy should keep in mind..."
              value={extraNotes}
              onChange={(e) => setExtraNotes(e.target.value)}
            />
          </label>

          <label className="prep-field">
            <span>Your Question *</span>
            <textarea
              rows="3"
              placeholder="Write the question you want the tarot cards to illuminate..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleEnterSession(e);
                }
              }}
              required
            />
          </label>
        </div>

        <label className="prepare-consent">
          <input
            type="checkbox"
            checked={aiConsent}
            onChange={(e) => setAiConsent(e.target.checked)}
          />
          <span>
            I give my explicit consent (açık rıza) for the details above to be sent to Google Gemini,
            an AI service located abroad, to generate my tarot interpretation. See the{' '}
            <a href="/privacy" target="_blank" rel="noreferrer">
              KVKK Privacy Notice
            </a>
            .
          </span>
        </label>

        {errorMsg && <div className="prepare-error-box">{errorMsg}</div>}

        <div className="prepare-footer-actions">
          <button
            type="button"
            className="prep-back-btn"
            onClick={() => navigate('/tarot-reading')}
          >
            ← Change Spread
          </button>
          <button type="submit" className="prep-enter-btn" disabled={validating}>
            {validating ? 'Checking...' : 'Enter ✦'}
          </button>
        </div>
      </form>
    </div>
  );
}