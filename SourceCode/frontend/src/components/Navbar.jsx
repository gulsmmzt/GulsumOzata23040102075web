import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';
import { login, register, saveSession, clearSession } from '../services/api';

export default function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [adminViewOpen, setAdminViewOpen] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [kvkkAccepted, setKvkkAccepted] = useState(false);

  const [cartCount, setCartCount] = useState(() => {
    try {
      const cart = JSON.parse(localStorage.getItem('lunarcana_cart') || '[]');
      return cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    } catch {
      return 0;
    }
  });

  const [session, setSession] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('lunarcana_session') || 'null');
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const syncState = () => {
      try {
        const cart = JSON.parse(localStorage.getItem('lunarcana_cart') || '[]');
        setCartCount(cart.reduce((sum, item) => sum + (item.quantity || 1), 0));
      } catch {
        setCartCount(0);
      }

      try {
        const currentSession = JSON.parse(localStorage.getItem('lunarcana_session') || 'null');
        setSession(currentSession);
      } catch {
        setSession(null);
      }
    };

    syncState();
    const interval = setInterval(syncState, 500);
    window.addEventListener('storage', syncState);
    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', syncState);
    };
  }, []);

  const openAuthModal = (mode) => {
    setAuthMode(mode);
    setAuthError('');
    setAuthModalOpen(true);
  };

  // Giriş / kayıt artık backend'e gidiyor.
  // Rolü kullanıcı seçmiyor: backend token ile birlikte gerçek rolü (USER / ADMIN) döndürüyor.
  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);

    try {
      const response =
        authMode === 'login'
          ? await login(email.trim(), password)
          : await register(fullName.trim(), email.trim(), password, kvkkAccepted);

      const newSession = saveSession(response);
      setSession(newSession);
      setAuthModalOpen(false);
      setEmail('');
      setPassword('');
      setFullName('');
      setKvkkAccepted(false);
      setAdminViewOpen(newSession.role === 'admin');
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    clearSession();
    setSession(null);
    setAdminViewOpen(false);
    navigate('/home');
  };

  const isMember = session?.role === 'member';
  const isAdmin = session?.role === 'admin';

  return (
    <>
      <header className="lunarcana-topbar">
        <div className="topbar-left">
          <Link to="/home" className="topbar-brand" onClick={() => setMenuOpen(false)}>
            LUNARCANA
          </Link>
        </div>

        <div className="topbar-right">
          {isMember && (
            <div className="role-status-badge member-badge">
              ✦ Member Session
            </div>
          )}

          {isAdmin && (
            <button
              type="button"
              className="role-status-badge admin-badge-btn"
              onClick={() => setAdminViewOpen((prev) => !prev)}
            >
              ✦ Admin Panel {adminViewOpen ? '✕' : '↓'}
            </button>
          )}

          {!session ? (
            <div className="auth-actions-group">
              <button
                type="button"
                className="topbar-login-btn"
                onClick={() => openAuthModal('login')}
              >
                Login
              </button>
              <button
                type="button"
                className="topbar-signup-btn"
                onClick={() => openAuthModal('signup')}
              >
                Sign Up
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="topbar-logout-btn"
              onClick={handleLogout}
            >
              Log Out
            </button>
          )}

          <button
            type="button"
            className="topbar-cart-btn"
            aria-label="Open Moon Coins Cart"
            onClick={() => navigate('/moon-coins')}
          >
            <svg
              className="topbar-cart-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
              <path d="M2.5 3.5h3l2.2 11.2a1.5 1.5 0 0 0 1.5 1.2h8.8a1.5 1.5 0 0 0 1.45-1.12L21 7.5H6.2" />
            </svg>
            {cartCount > 0 && <span className="topbar-cart-count">{cartCount}</span>}
          </button>

          <button
            type="button"
            className="topbar-drawer-toggle"
            aria-label="Toggle Navigation Menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      {isAdmin && adminViewOpen && (
        <section className="admin-topbar-drawer">
          <div className="admin-drawer-inner">
            <div className="admin-drawer-top">
              <div>
                <span className="admin-drawer-kicker">LUNARCANA CONTROL ROOM</span>
                <h2>Admin Sanctuary Overview</h2>
              </div>
              <button
                type="button"
                className="admin-close-btn"
                onClick={() => setAdminViewOpen(false)}
              >
                Close ✕
              </button>
            </div>

            <div className="admin-cards-row">
              <div className="admin-metric-card">
                <span>ACTIVE GUARDIAN</span>
                <strong>Tomy Sanctuary</strong>
                <p>4 tarot spreads and 4 Moon Coin bundles configured.</p>
              </div>
              <div className="admin-metric-card">
                <span>DATABASE LINK</span>
                <strong>PostgreSQL Connected</strong>
                <p>Served by the Spring Boot REST API.</p>
              </div>
              <div className="admin-metric-card">
                <span>ROLE ACCESS</span>
                <strong>Administrator</strong>
                <p>Signed in as {session.email}.</p>
              </div>
            </div>

            <Link
              to="/admin"
              className="auth-submit-btn admin-open-link"
              onClick={() => setAdminViewOpen(false)}
            >
              Open Admin Panel →
            </Link>
          </div>
        </section>
      )}

      {menuOpen && (
        <div className="lunarcana-nav-backdrop" onClick={() => setMenuOpen(false)}>
          <aside className="lunarcana-nav-panel" onClick={(e) => e.stopPropagation()}>
            <div className="nav-panel-header">
              <span>Choose your destination</span>
              <button type="button" onClick={() => setMenuOpen(false)}>✕</button>
            </div>

            <nav className="nav-panel-links">
              <Link to="/home" onClick={() => setMenuOpen(false)}>✦ Home</Link>
              <Link to="/tarot-reading" onClick={() => setMenuOpen(false)}>✦ Tarot Reading</Link>
              <Link to="/tarot-library" onClick={() => setMenuOpen(false)}>✦ Tarot Library</Link>
              <Link to="/cat-universe" onClick={() => setMenuOpen(false)}>✦ Cat Universe</Link>
              <Link to="/moon-coins" onClick={() => setMenuOpen(false)}>✦ Moon Coins</Link>
              <Link to="/my-wallet" onClick={() => setMenuOpen(false)}>✦ My Wallet</Link>
              <Link to="/my-history" onClick={() => setMenuOpen(false)}>✦ My History</Link>
              <Link to="/privacy" onClick={() => setMenuOpen(false)}>✦ Privacy (KVKK)</Link>
              {isMember && (
                <Link to="/account" onClick={() => setMenuOpen(false)}>✦ My Account</Link>
              )}
            </nav>

            <div className="nav-panel-footer">
              ✦ Let Tomy and the universe guide you ✦
            </div>
          </aside>
        </div>
      )}

      {authModalOpen && (
        <div className="auth-modal-backdrop" onClick={() => setAuthModalOpen(false)}>
          <div className="auth-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="auth-modal-head">
              <div>
                <span className="auth-eyebrow">LUNARCANA ACCESS</span>
                <h3>{authMode === 'login' ? 'Login' : 'Sign Up'}</h3>
              </div>
              <button type="button" className="auth-close-btn" onClick={() => setAuthModalOpen(false)}>
                ✕
              </button>
            </div>

            <form className="auth-form" onSubmit={handleAuthSubmit}>
              {authMode === 'signup' && (
                <label className="auth-field">
                  <span>Full Name</span>
                  <input
                    type="text"
                    placeholder="Your name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </label>
              )}

              <label className="auth-field">
                <span>Email</span>
                <input
                  type="email"
                  placeholder="you@lunarcana.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </label>

              <label className="auth-field">
                <span>Password</span>
                <input
                  type="password"
                  placeholder={authMode === 'signup' ? 'At least 8 characters' : '••••••••'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </label>

              {authMode === 'signup' && (
                <label className="auth-consent">
                  <input
                    type="checkbox"
                    checked={kvkkAccepted}
                    onChange={(e) => setKvkkAccepted(e.target.checked)}
                    required
                  />
                  <span>
                    I have read the{' '}
                    <a href="/privacy" target="_blank" rel="noreferrer">
                      KVKK Privacy Notice
                    </a>{' '}
                    and understand how my data is processed.
                  </span>
                </label>
              )}

              {authError && <p className="auth-error">{authError}</p>}

              <button type="submit" className="auth-submit-btn" disabled={authLoading}>
                {authLoading
                  ? 'Please wait...'
                  : authMode === 'login'
                    ? 'Login ✦'
                    : 'Create Account ✦'}
              </button>

              <button
                type="button"
                className="auth-switch-link"
                onClick={() => {
                  setAuthMode(authMode === 'login' ? 'signup' : 'login');
                  setAuthError('');
                }}
              >
                {authMode === 'login'
                  ? "Don't have an account? Sign up"
                  : 'Already have an account? Login'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}