import React, { useState, useEffect } from 'react';
import '../styles/MoonCoins.css';
import { getProducts, checkout, getSession } from '../services/api';
import ProductQuestions from '../components/ProductQuestions';

function formatCardNumber(value) {
  const digits = value.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(.{4})/g, '$1 ').trim();
}

function formatExpiry(value) {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function formatCvv(value) {
  return value.replace(/\D/g, '').slice(0, 3);
}

function validatePaymentForm({ cardHolder, cardNumber, expiry, cvv }) {
  const cleanHolder = cardHolder.trim();
  if (!cleanHolder || !/^[A-Za-zÇĞİÖŞÜçğıöşü\s]{2,}$/.test(cleanHolder)) {
    return 'Please enter a valid entry for cardholder name.';
  }

  const digitsCard = cardNumber.replace(/\D/g, '');
  if (digitsCard.length !== 16) {
    return 'Please enter a valid entry: card number must be 16 digits.';
  }

  const expiryMatch = expiry.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
  if (!expiryMatch) {
    return 'Please enter a valid entry: expiry month must be between 01 and 12 (MM/YY).';
  }

  const expMonth = Number(expiryMatch[1]);
  const expYear = 2000 + Number(expiryMatch[2]);
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;

  if (expYear < currentYear || (expYear === currentYear && expMonth < currentMonth)) {
    return 'Please enter a valid entry: card expiration date is in the past.';
  }

  if (!/^\d{3}$/.test(cvv)) {
    return 'Please enter a valid entry: CVV must be 3 digits.';
  }

  return '';
}

export default function MoonCoins() {
  const [selectedId, setSelectedId] = useState(null);

  // Paketler artık backend'den (GET /api/products) geliyor
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const loadProducts = () =>
    getProducts()
      .then((data) => {
        // Backend alan adlarını sayfanın kullandığı adlara çeviriyoruz
        setProducts(
          data.map((p) => ({
            id: p.id,
            name: p.name,
            description: p.description,
            coins: p.coinAmount,
            price: Number(p.price),
            stock: p.stock
          }))
        );
      })
      .catch(() => setLoadError('Could not load Moon Coin bundles. Is the backend running?'))
      .finally(() => setLoading(false));

  useEffect(() => {
    loadProducts();
  }, []);
  const [cart, setCart] = useState(() => {
    try {
      // Eski sürümden kalan (id'si metin olan) sepet ürünlerini atıyoruz
      return JSON.parse(localStorage.getItem('lunarcana_cart') || '[]').filter(
        (item) => typeof item.id === 'number'
      );
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [addedToast, setAddedToast] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [formError, setFormError] = useState('');
  const [paymentDone, setPaymentDone] = useState(false);
  const [paying, setPaying] = useState(false);
  const [questionProduct, setQuestionProduct] = useState(null);

  useEffect(() => {
    localStorage.setItem('lunarcana_cart', JSON.stringify(cart));
  }, [cart]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalCoins = cart.reduce((sum, item) => sum + item.coins * item.quantity, 0);

  const handleAddToCart = (pack, e) => {
    e.stopPropagation();
    setSelectedId(pack.id);
    setPaymentDone(false);
    setFormError('');

    setCart((prev) => {
      const existing = prev.find((item) => item.id === pack.id);
      if (existing) {
        return prev.map((item) =>
          item.id === pack.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...pack, quantity: 1 }];
    });

    setAddedToast(`${pack.name} added to cart`);
    setTimeout(() => {
      setAddedToast('');
    }, 2200);
  };

  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Ödeme artık backend'e gidiyor: POST /api/orders
  const handleCompletePayment = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    // Satın alma için giriş yapmış olmak gerekiyor (siparişi hesaba kaydediyoruz)
    if (!getSession()?.token) {
      setFormError('Please log in to complete your purchase.');
      return;
    }

    const validationMessage = validatePaymentForm({
      cardHolder,
      cardNumber,
      expiry,
      cvv
    });

    if (validationMessage) {
      setFormError(validationMessage);
      return;
    }

    setFormError('');
    setPaying(true);

    try {
      // Backend'e sadece ürün id + adet gidiyor; fiyatı backend kendisi hesaplıyor
      await checkout(
        cart.map((item) => ({ productId: item.id, quantity: item.quantity }))
      );

      // Coinler backend'de cüzdana eklendi (WalletService.credit)
      setCart([]);
      setShowCheckoutForm(false);
      setPaymentDone(true);
      setCardHolder('');
      setCardNumber('');
      setExpiry('');
      setCvv('');
      loadProducts(); // stoklar azaldı, listeyi yenile
    } catch (err) {
      setFormError(err.message);
    } finally {
      setPaying(false);
    }
  };

  return (
    <div className="moon-coins-page">
      <button
        type="button"
        className="floating-cart-btn"
        aria-label="Open Cart"
        onClick={() => {
          setIsCartOpen(true);
          setPaymentDone(false);
          setFormError('');
        }}
      >
        <svg
          className="cart-svg-icon"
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
        <span className="cart-btn-label">Cart</span>
        {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
      </button>

      {addedToast && <div className="cart-toast">✦ {addedToast}</div>}

      <div className="moon-coins-header">
        <span className="moon-coins-kicker">LUNARCANA TREASURY</span>
        <h1 className="moon-coins-title">Moon Coins</h1>
        <p className="moon-coins-subtitle">Choose a coin bundle with Tomy and add it to your cart.</p>
      </div>

      {loading && <p className="moon-coins-subtitle">Tomy is fetching the bundles...</p>}
      {loadError && <p className="moon-coins-subtitle">{loadError}</p>}

      <div className="coin-packages-grid">
        {products.map((pack) => {
          const isSelected = selectedId === pack.id;
          return (
            <div
              key={pack.id}
              className={`coin-package-card ${isSelected ? 'selected' : ''}`}
              onClick={() => setSelectedId(pack.id)}
            >
              <h2 className="package-name">{pack.name}</h2>
              <div className="package-coins">✦ {pack.coins} Moon Coins</div>
              <div className="package-price">{pack.price} TL</div>
              <div className="package-stock">
                {pack.stock > 0 ? `${pack.stock} in stock` : 'Out of stock'}
              </div>
              <button
                type="button"
                className="package-purchase-btn"
                disabled={pack.stock === 0}
                onClick={(e) => handleAddToCart(pack, e)}
              >
                {pack.stock > 0 ? 'Add to Cart' : 'Sold Out'}
              </button>
              <button
                type="button"
                className="package-questions-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setQuestionProduct(pack);
                }}
              >
                ? Questions & Answers
              </button>
            </div>
          );
        })}
      </div>

      {questionProduct && (
        <ProductQuestions product={questionProduct} onClose={() => setQuestionProduct(null)} />
      )}

      {isCartOpen && (
        <div
          className="cart-modal-backdrop"
          onClick={() => {
            setIsCartOpen(false);
            setShowCheckoutForm(false);
            setFormError('');
          }}
        >
          <div className="cart-modal-window" onClick={(e) => e.stopPropagation()}>
            <div className="cart-modal-header">
              <div>
                <span className="checkout-label">LUNARCANA CART</span>
                <h3>Your Moon Coin Cart</h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => {
                  setIsCartOpen(false);
                  setShowCheckoutForm(false);
                  setFormError('');
                }}
              >
                ✕
              </button>
            </div>

            {paymentDone ? (
              <div className="payment-success-box">
                <p>
                  Payment completed! Tomy added your Moon Coins to your wallet and saved the receipt to your history.
                </p>
                <button
                  type="button"
                  className="checkout-submit-btn"
                  onClick={() => {
                    setPaymentDone(false);
                    setIsCartOpen(false);
                  }}
                >
                  Done ✦
                </button>
              </div>
            ) : cart.length === 0 ? (
              <div className="empty-cart-box">
                <p>Your cart is currently empty. Add a Moon Coin bundle to begin.</p>
                <button
                  type="button"
                  className="checkout-secondary-btn"
                  onClick={() => setIsCartOpen(false)}
                >
                  Browse Bundles
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items-list">
                  {cart.map((item) => (
                    <div key={item.id} className="cart-item-row">
                      <div className="cart-item-info">
                        <strong>{item.name}</strong>
                        <span>✦ {item.coins * item.quantity} Moon Coins</span>
                      </div>
                      <div className="cart-item-controls">
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          −
                        </button>
                        <span className="qty-value">{item.quantity}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          +
                        </button>
                        <span className="cart-item-price">{item.price * item.quantity} TL</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-summary-bar">
                  <div>
                    <span className="summary-coins">Total: ✦ {totalCoins} Moon Coins</span>
                  </div>
                  <div className="checkout-total">{totalPrice} TL</div>
                </div>

                {!showCheckoutForm ? (
                  <div className="checkout-actions">
                    <button
                      type="button"
                      className="checkout-secondary-btn"
                      onClick={() => setIsCartOpen(false)}
                    >
                      Continue Shopping
                    </button>
                    <button
                      type="button"
                      className="checkout-submit-btn"
                      onClick={() => {
                        setShowCheckoutForm(true);
                        setFormError('');
                      }}
                    >
                      Proceed to Payment →
                    </button>
                  </div>
                ) : (
                  <form className="checkout-form" onSubmit={handleCompletePayment} noValidate>
                    <div className="checkout-row">
                      <label className="checkout-field">
                        <span>Cardholder Name</span>
                        <input
                          type="text"
                          placeholder="Gulsum"
                          value={cardHolder}
                          onChange={(e) => {
                            setCardHolder(e.target.value);
                            if (formError) setFormError('');
                          }}
                          required
                        />
                      </label>
                      <label className="checkout-field">
                        <span>Card Number</span>
                        <input
                          type="text"
                          inputMode="numeric"
                          placeholder="4543 1234 5678 9012"
                          value={cardNumber}
                          onChange={(e) => {
                            setCardNumber(formatCardNumber(e.target.value));
                            if (formError) setFormError('');
                          }}
                          required
                        />
                      </label>
                    </div>

                    <div className="checkout-row">
                      <label className="checkout-field">
                        <span>Expiry Date (MM/YY)</span>
                        <input
                          type="text"
                          inputMode="numeric"
                          placeholder="08/29"
                          value={expiry}
                          onChange={(e) => {
                            setExpiry(formatExpiry(e.target.value));
                            if (formError) setFormError('');
                          }}
                          required
                        />
                      </label>
                      <label className="checkout-field">
                        <span>CVV</span>
                        <input
                          type="text"
                          inputMode="numeric"
                          placeholder="742"
                          value={cvv}
                          onChange={(e) => {
                            setCvv(formatCvv(e.target.value));
                            if (formError) setFormError('');
                          }}
                          required
                        />
                      </label>
                    </div>

                    {formError && <div className="checkout-error-box">{formError}</div>}

                    <div className="checkout-actions">
                      <button
                        type="button"
                        className="checkout-secondary-btn"
                        onClick={() => {
                          setShowCheckoutForm(false);
                          setFormError('');
                        }}
                      >
                        Back to Cart
                      </button>
                      <button type="submit" className="checkout-submit-btn" disabled={paying}>
                        {paying ? 'Processing...' : `Pay ${totalPrice} TL ✦`}
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}