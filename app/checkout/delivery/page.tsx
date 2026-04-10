'use client';
import { useState } from 'react';
import styles from '../checkout.module.css';
import Link from 'next/link';

const mockCartItems = [
  { id: 1, name: 'Pepperoni Pizza', price: 1450, quantity: 1, emoji: '🍕' },
  { id: 2, name: 'Pasta Carbonara', price: 1100, quantity: 1, emoji: '🍝' },
  { id: 3, name: 'Iced Coffee', price: 450, quantity: 2, emoji: '☕' },
];

const tipOptions = [0, 50, 100, 150, 200];

type PaymentMethod = 'card' | 'cash';

export default function DeliveryCheckoutPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [saveInfo, setSaveInfo] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [cardName, setCardName] = useState('');
  const [selectedTip, setSelectedTip] = useState(100);
  const [confirmed, setConfirmed] = useState(false);

  const deliveryFee = 200;
  const subtotal = mockCartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const vat = Math.round(subtotal * 0.05);
  const serviceFee = 150;
  const total = subtotal + vat + serviceFee + deliveryFee + selectedTip;

  const handleConfirm = () => {
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className={styles.successPage}>
        <div className={styles.successCard}>
          <div className={styles.successIcon}>✅</div>
          <h2>Order Placed!</h2>
          <p>Your delivery order is on its way.</p>
          <p style={{ color: '#e85d04', fontWeight: '700', fontSize: '24px', margin: '16px 0' }}>PKR {total.toLocaleString()}</p>
          <p style={{ color: '#666', marginBottom: '24px' }}>Estimated delivery time: <strong>45 minutes</strong></p>
          <Link href="/" className="btn-primary">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <Link href="/menu" className={styles.backBtn}>← Back to Menu</Link>
          <div className={styles.orderTypeBadge}>
            <span>🚚 Delivery</span>
            <span className={styles.eta}>⏱️ Est. 45 min</span>
          </div>
        </div>

        <h1 className={styles.pageTitle}>Complete Your Order</h1>

        <div className={styles.checkoutLayout}>
          {/* Left - Form */}
          <div className={styles.formSection}>
            {/* Personal Details */}
            <div className={styles.formCard}>
              <h3 className={styles.formCardTitle}>👤 Personal Details</h3>
              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Full Name</label>
                  <input
                    className={styles.input}
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Phone Number</label>
                  <input
                    className={styles.input}
                    type="tel"
                    placeholder="+92 300 0000000"
                    value={phone}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPhone(e.target.value)}
                  />
                </div>
                <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                  <label className={styles.label}>Email Address</label>
                  <input
                    className={styles.input}
                    type="email"
                    placeholder="john@example.com"
                    value={email}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                  />
                </div>
                <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                  <label className={styles.label}>Delivery Address</label>
                  <input
                    className={styles.input}
                    type="text"
                    placeholder="House/Flat No., Street, Area, City"
                    value={address}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAddress(e.target.value)}
                  />
                </div>
              </div>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={saveInfo}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSaveInfo(e.target.checked)}
                />
                Save my information for faster checkout
              </label>
            </div>

            {/* Payment Methods */}
            <div className={styles.formCard}>
              <h3 className={styles.formCardTitle}>💳 Payment Method</h3>
              <div className={styles.paymentMethods}>
                <button
                  className={`${styles.paymentBtn} ${paymentMethod === 'card' ? styles.paymentBtnActive : ''}`}
                  onClick={() => setPaymentMethod('card')}
                >
                  💳 Credit / Debit Card
                </button>
                <button
                  className={`${styles.paymentBtn} ${paymentMethod === 'cash' ? styles.paymentBtnActive : ''}`}
                  onClick={() => setPaymentMethod('cash')}
                >
                  💵 Cash on Delivery
                </button>
              </div>

              {paymentMethod === 'card' && (
                <div className={styles.cardDetails}>
                  <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                    <label className={styles.label}>Card Number</label>
                    <input
                      className={styles.input}
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      value={cardNumber}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCardNumber(e.target.value)}
                    />
                  </div>
                  <div className={styles.cardRow}>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>Expiry Date</label>
                      <input
                        className={styles.input}
                        type="text"
                        placeholder="MM/YY"
                        value={expiry}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setExpiry(e.target.value)}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>CVC</label>
                      <input
                        className={styles.input}
                        type="text"
                        placeholder="123"
                        value={cvc}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCvc(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Cardholder Name</label>
                    <input
                      className={styles.input}
                      type="text"
                      placeholder="John Doe"
                      value={cardName}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCardName(e.target.value)}
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'cash' && (
                <div className={styles.cashNote}>
                  <span>🚴</span>
                  <p>Pay with cash when the delivery rider arrives.</p>
                </div>
              )}
            </div>
          </div>

          {/* Right - Cart Summary */}
          <div className={styles.summaryPanel}>
            <h3 className={styles.summaryTitle}>📋 Order Summary</h3>
            <div className={styles.summaryItems}>
              {mockCartItems.map(item => (
                <div key={item.id} className={styles.summaryItem}>
                  <span className={styles.summaryItemEmoji}>{item.emoji}</span>
                  <div className={styles.summaryItemInfo}>
                    <p className={styles.summaryItemName}>{item.name}</p>
                    <p className={styles.summaryItemQty}>x{item.quantity}</p>
                  </div>
                  <span className={styles.summaryItemPrice}>PKR {(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>

            {/* Tip */}
            <div className={styles.tipSection}>
              <h4 className={styles.tipTitle}>🙏 Tip for Rider</h4>
              <div className={styles.tipOptions}>
                {tipOptions.map(tip => (
                  <button
                    key={tip}
                    className={`${styles.tipBtn} ${selectedTip === tip ? styles.tipBtnActive : ''}`}
                    onClick={() => setSelectedTip(tip)}
                  >
                    {tip === 0 ? 'No Tip' : `PKR ${tip}`}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.pricingBreakdown}>
              <div className={styles.priceRow}>
                <span>Subtotal</span>
                <span>PKR {subtotal.toLocaleString()}</span>
              </div>
              <div className={styles.priceRow}>
                <span>VAT (5%)</span>
                <span>PKR {vat.toLocaleString()}</span>
              </div>
              <div className={styles.priceRow}>
                <span>Service Fee</span>
                <span>PKR {serviceFee.toLocaleString()}</span>
              </div>
              <div className={styles.priceRow}>
                <span>Delivery Fee</span>
                <span>PKR {deliveryFee.toLocaleString()}</span>
              </div>
              {selectedTip > 0 && (
                <div className={styles.priceRow}>
                  <span>Tip</span>
                  <span>PKR {selectedTip.toLocaleString()}</span>
                </div>
              )}
              <div className={`${styles.priceRow} ${styles.priceTotal}`}>
                <span>Total</span>
                <span>PKR {total.toLocaleString()}</span>
              </div>
            </div>

            <button className={styles.confirmBtn} onClick={handleConfirm}>
              Proceed to Checkout 🚀
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
