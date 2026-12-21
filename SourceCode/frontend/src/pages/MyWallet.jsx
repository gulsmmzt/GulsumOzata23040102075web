import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/MyWallet.css';
import { getSession, getWallet } from '../services/api';

export default function MyWallet() {
  const navigate = useNavigate();

  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [notice, setNotice] = useState('');

  // Bakiye ve hareketler backend'den geliyor: GET /api/wallet
  useEffect(() => {
    if (!getSession()?.token) {
      setNotice('Log in to see your Moon Coin wallet.');
      return;
    }

    const TYPE_LABELS = { PURCHASE: 'Moon Coins Purchase', READING: 'Tarot Reading' };

    getWallet()
      .then((wallet) => {
        setBalance(wallet.balance);
        setTransactions(
          wallet.transactions.map((t) => ({
            id: t.id,
            title: t.description
              ? `${TYPE_LABELS[t.type] || t.type} · ${t.description}`
              : TYPE_LABELS[t.type] || t.type,
            date: new Date(t.createdAt).toLocaleString('en-US', {
              dateStyle: 'medium',
              timeStyle: 'short'
            }),
            coins: t.amount
          }))
        );
      })
      .catch((err) => setNotice(err.message));
  }, []);

  const totalEarned = transactions
    .filter((t) => t.coins > 0)
    .reduce((sum, t) => sum + t.coins, 0);

  const totalSpent = transactions
    .filter((t) => t.coins < 0)
    .reduce((sum, t) => sum + Math.abs(t.coins), 0);

  return (
    <div className="wallet-page">
      <div className="wallet-header">
        <span className="wallet-kicker">LUNARCANA TREASURY</span>
        <h1 className="wallet-title">My Wallet</h1>
        <p className="wallet-subtitle">Manage your Moon Coins and track Tomy&apos;s cosmic ledger.</p>
      </div>

      {notice && <p className="wallet-subtitle">{notice}</p>}

      <div className="wallet-overview-grid">
        <div className="wallet-balance-card">
          <div className="balance-card-top">
            <span className="balance-label">AVAILABLE BALANCE</span>
            <span className="guardian-tag">✦ Protected by Tomy</span>
          </div>

          <div className="balance-amount">
            <span className="balance-star">✦</span>
            <span>{balance}</span>
            <span className="balance-unit">Moon Coins</span>
          </div>

          <p className="balance-note">
            Use your Moon Coins to unlock tarot spreads and deeper guidance across Lunarcana.
          </p>

          <button
            type="button"
            className="get-coins-btn"
            onClick={() => navigate('/moon-coins')}
          >
            Get More Coins ✦
          </button>
        </div>

        <div className="wallet-stats-column">
          <div className="stat-box">
            <span className="stat-label">TOTAL ACQUIRED</span>
            <strong className="stat-value credit">+{totalEarned} Moon Coins</strong>
          </div>
          <div className="stat-box">
            <span className="stat-label">TOTAL SPENT ON READINGS</span>
            <strong className="stat-value debit">-{totalSpent} Moon Coins</strong>
          </div>
          <div className="stat-box">
            <span className="stat-label">RECENT ACTIVITY</span>
            <strong className="stat-value neutral">{transactions.length} Transactions</strong>
          </div>
        </div>
      </div>

      <div className="wallet-ledger-section">
        <div className="ledger-header">
          <h2>Coin Activity</h2>
          <span>Latest updates first</span>
        </div>

        {transactions.length === 0 ? (
          <div className="empty-ledger-box">
            <p>No coin activity yet. Tomy is ready whenever you add your first bundle.</p>
          </div>
        ) : (
          <div className="ledger-list">
            {transactions.map((item) => {
              const isPositive = item.coins >= 0;
              return (
                <div key={item.id} className="ledger-row">
                  <div className="ledger-left">
                    <span className={`ledger-dot ${isPositive ? 'positive' : 'negative'}`}>
                      {isPositive ? '✦' : '✧'}
                    </span>
                    <div>
                      <strong className="ledger-item-title">{item.title}</strong>
                      <span className="ledger-item-date">{item.date}</span>
                    </div>
                  </div>

                  <div className={`ledger-amount ${isPositive ? 'positive' : 'negative'}`}>
                    {isPositive ? `+${item.coins}` : item.coins} Coins
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}