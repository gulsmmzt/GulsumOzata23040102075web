import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { readingToParagraphs } from '../utils/formatReading';
import '../styles/MyHistory.css';
import { getMyOrders, getMyReadings, getSession } from '../services/api';

export default function MyHistory() {
  const [activeTab, setActiveTab] = useState('all');
  const [purchaseHistory, setPurchaseHistory] = useState([]);
  const [readingHistory, setReadingHistory] = useState([]);
  const [selectedReading, setSelectedReading] = useState(null);
  const [purchaseNotice, setPurchaseNotice] = useState('');

  useEffect(() => {
    // Satın almalar ve fal okumaları backend'den geliyor
    if (getSession()?.token) {
      getMyOrders()
        .then((orders) => setPurchaseHistory(orders))
        .catch((err) => setPurchaseNotice(err.message));

      getMyReadings()
        .then((readings) =>
          setReadingHistory(
            readings.map((r) => ({
              id: r.id,
              spreadName: r.spreadName,
              date: new Date(r.createdAt).toLocaleString('en-US', {
                dateStyle: 'medium',
                timeStyle: 'short'
              }),
              sortTime: new Date(r.createdAt).getTime(),
              cards: r.cards,
              coinsSpent: r.coinsSpent,
              question: r.question,
              summary: r.interpretation
            }))
          )
        )
        .catch((err) => setPurchaseNotice(err.message));
    } else {
      setPurchaseNotice('Log in to see your readings and purchases.');
    }
  }, []);

  const combinedItems = [
    ...purchaseHistory.map((order) => ({
      id: `purchase-${order.id}`,
      kind: 'purchase',
      title: `Order #${order.id}`,
      date: new Date(order.createdAt).toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short'
      }),
      sortTime: new Date(order.createdAt).getTime(),
      items: order.items,
      status: order.status,
      coinsBadge: `+${order.totalCoins} Moon Coins`,
      amountBadge: `${Number(order.totalAmount)} TL`,
      raw: order
    })),
    ...readingHistory.map((item) => ({
      id: `reading-${item.id}`,
      kind: 'reading',
      title: item.spreadName || 'Tarot Reading',
      date: item.date || '',
      sortTime: item.sortTime,
      cardsPreview: Array.isArray(item.cards) ? item.cards.join(', ') : '',
      coinsBadge: item.coinsSpent ? `-${item.coinsSpent} Coins` : '',
      raw: item
    }))
  ];

  // En yeni kayıt en üstte
  combinedItems.sort((a, b) => (b.sortTime || Date.parse(b.date) || 0) - (a.sortTime || Date.parse(a.date) || 0));

  const filteredItems = combinedItems.filter((entry) => {
    if (activeTab === 'all') return true;
    return entry.kind === activeTab;
  });

  return (
    <div className="history-page">
      <div className="history-page-header">
        <span className="history-page-kicker">LUNARCANA CHRONICLES</span>
        <h1 className="history-page-title">My History</h1>
        <p className="history-page-subtitle">
          Review your tarot readings and Moon Coin transactions recorded with Tomy.
        </p>
      </div>

      <div className="history-toolbar">
        <div className="history-tabs">
          <button
            type="button"
            className={`history-tab-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All ({combinedItems.length})
          </button>
          <button
            type="button"
            className={`history-tab-btn ${activeTab === 'reading' ? 'active' : ''}`}
            onClick={() => setActiveTab('reading')}
          >
            Readings ({readingHistory.length})
          </button>
          <button
            type="button"
            className={`history-tab-btn ${activeTab === 'purchase' ? 'active' : ''}`}
            onClick={() => setActiveTab('purchase')}
          >
            Purchases ({purchaseHistory.length})
          </button>
        </div>
      </div>

      {purchaseNotice && (activeTab === 'purchase' || activeTab === 'all') && (
        <p className="history-page-subtitle">{purchaseNotice}</p>
      )}

      {filteredItems.length === 0 ? (
        <div className="history-empty-card">
          <h3>No History Records Yet</h3>
          <p>
            Once you complete a Moon Coin bundle or draw a tarot spread with Tomy, your activity will appear here.
          </p>
        </div>
      ) : (
        <div className="history-entries-grid">
          {filteredItems.map((entry) => (
            <div key={entry.id} className="history-entry-card">
              <div className="history-entry-top">
                <span className="history-entry-tag">
                  {entry.kind === 'reading' ? '✦ TAROT SPREAD' : '✦ COIN BUNDLE'}
                </span>
                {entry.coinsBadge && (
                  <span
                    className={`history-coin-pill ${
                      entry.kind === 'purchase' ? 'credit' : 'debit'
                    }`}
                  >
                    {entry.coinsBadge}
                  </span>
                )}
              </div>

              <h2 className="history-entry-title">{entry.title}</h2>
              {entry.date && <div className="history-entry-date">{entry.date}</div>}

              {entry.kind === 'reading' && entry.cardsPreview && (
                <p className="history-entry-cards">{entry.cardsPreview}</p>
              )}

              {entry.kind === 'purchase' && (
                <>
                  <ul className="history-order-items">
                    {entry.items.map((item) => (
                      <li key={item.productId}>
                        {item.productName} × {item.quantity}
                        <span>{Number(item.unitPrice) * item.quantity} TL</span>
                      </li>
                    ))}
                  </ul>
                  <div className="history-entry-amount">
                    Paid: {entry.amountBadge} · {entry.status}
                  </div>
                </>
              )}

              {entry.kind === 'reading' && (
                <button
                  type="button"
                  className="view-reading-btn"
                  onClick={() => setSelectedReading(entry.raw)}
                >
                  View Reading →
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {selectedReading && createPortal(
        <div className="reading-modal-backdrop" onClick={() => setSelectedReading(null)}>
          <div className="reading-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="reading-modal-header">
              <div>
                <span className="history-entry-tag">✦ SAVED READING</span>
                <h3>{selectedReading.spreadName || 'Tarot Reading'}</h3>
              </div>
              <button
                type="button"
                className="reading-modal-close"
                onClick={() => setSelectedReading(null)}
              >
                ✕
              </button>
            </div>

            {selectedReading.date && (
              <div className="reading-modal-date">{selectedReading.date}</div>
            )}

            <div className="reading-modal-cards">
              {(selectedReading.cards || []).map((card, idx) => (
                <div key={`${card}-${idx}`} className="reading-card-chip">
                  <span>0{idx + 1}</span>
                  <strong>{card}</strong>
                </div>
              ))}
            </div>

            {selectedReading.question && (
              <p className="reading-modal-question">&ldquo;{selectedReading.question}&rdquo;</p>
            )}

            {selectedReading.summary && (
              <div className="reading-modal-note">
                {readingToParagraphs(selectedReading.summary).map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            )}
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}