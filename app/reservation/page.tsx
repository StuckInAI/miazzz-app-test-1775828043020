'use client';
import { useState } from 'react';
import styles from './reservation.module.css';
import Link from 'next/link';

const timeSlots = [
  { id: 1, time: '6:00 PM', available: true },
  { id: 2, time: '6:30 PM', available: false },
  { id: 3, time: '7:00 PM', available: true },
  { id: 4, time: '7:30 PM', available: true },
  { id: 5, time: '8:00 PM', available: false },
  { id: 6, time: '8:30 PM', available: true },
  { id: 7, time: '9:00 PM', available: true },
  { id: 8, time: '9:30 PM', available: false },
];

export default function ReservationPage() {
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const handleConfirm = () => {
    if (!date || !selectedSlot) return;
    setConfirmed(true);
  };

  const selectedTime = timeSlots.find(s => s.id === selectedSlot);

  if (confirmed) {
    return (
      <div className={styles.successPage}>
        <div className={styles.successCard}>
          <div className={styles.successIcon}>🎉</div>
          <h2>Reservation Confirmed!</h2>
          <p>Your table has been reserved successfully.</p>
          <div className={styles.reservationDetails}>
            <div className={styles.detailRow}>
              <span>📅 Date</span>
              <span>{date}</span>
            </div>
            <div className={styles.detailRow}>
              <span>⏰ Time</span>
              <span>{selectedTime ? selectedTime.time : ''}</span>
            </div>
            <div className={styles.detailRow}>
              <span>👥 Guests</span>
              <span>{guests} people</span>
            </div>
          </div>
          <Link href="/" className="btn-primary" style={{ display: 'inline-flex', marginTop: '24px' }}>Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <Link href="/menu" className={styles.backBtn}>← Back to Menu</Link>
        </div>

        <div className={styles.pageHeading}>
          <h1>📅 Reserve a Table</h1>
          <p>Book your spot at La Bella Cucina</p>
        </div>

        <div className={styles.reservationLayout}>
          {/* Left - Form */}
          <div className={styles.formSection}>
            <div className={styles.formCard}>
              <h3 className={styles.cardTitle}>Reservation Details</h3>

              {/* Guests */}
              <div className={styles.formGroup}>
                <label className={styles.label}>👥 Number of Guests</label>
                <div className={styles.guestControl}>
                  <button
                    className={styles.guestBtn}
                    onClick={() => setGuests(prev => Math.max(1, prev - 1))}
                  >−</button>
                  <span className={styles.guestCount}>{guests}</span>
                  <button
                    className={styles.guestBtn}
                    onClick={() => setGuests(prev => Math.min(20, prev + 1))}
                  >+</button>
                  <span className={styles.guestLabel}>{guests === 1 ? 'person' : 'people'}</span>
                </div>
              </div>

              {/* Date */}
              <div className={styles.formGroup}>
                <label className={styles.label}>📅 Select Date</label>
                <input
                  className={styles.input}
                  type="date"
                  value={date}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDate(e.target.value)}
                />
              </div>

              {/* Time Slots */}
              <div className={styles.formGroup}>
                <label className={styles.label}>⏰ Available Time Slots</label>
                <div className={styles.slotsGrid}>
                  {timeSlots.map(slot => (
                    <button
                      key={slot.id}
                      className={`${styles.slotBtn} ${!slot.available ? styles.slotUnavailable : ''} ${selectedSlot === slot.id ? styles.slotSelected : ''}`}
                      onClick={() => slot.available && setSelectedSlot(slot.id)}
                      disabled={!slot.available}
                    >
                      {slot.time}
                      {!slot.available && <span className={styles.bookedLabel}>Booked</span>}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Details */}
            <div className={styles.formCard}>
              <h3 className={styles.cardTitle}>Contact Information</h3>
              <div className={styles.contactGrid}>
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
                  <label className={styles.label}>Special Requests (Optional)</label>
                  <textarea
                    className={styles.textarea}
                    placeholder="Any dietary requirements or special requests..."
                    value={notes}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setNotes(e.target.value)}
                    rows={3}
                  />
                </div>
              </div>
            </div>

            <button
              className={styles.confirmBtn}
              onClick={handleConfirm}
              disabled={!date || !selectedSlot}
            >
              Confirm Reservation 📅
            </button>
          </div>

          {/* Right - Info Panel */}
          <div className={styles.infoPanel}>
            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>🏷️ Reservation Summary</h3>
              <div className={styles.summaryItems}>
                <div className={styles.summaryItem}>
                  <span className={styles.summaryLabel}>Restaurant</span>
                  <span className={styles.summaryValue}>La Bella Cucina</span>
                </div>
                <div className={styles.summaryItem}>
                  <span className={styles.summaryLabel}>Guests</span>
                  <span className={styles.summaryValue}>{guests} {guests === 1 ? 'person' : 'people'}</span>
                </div>
                <div className={styles.summaryItem}>
                  <span className={styles.summaryLabel}>Date</span>
                  <span className={styles.summaryValue}>{date || 'Not selected'}</span>
                </div>
                <div className={styles.summaryItem}>
                  <span className={styles.summaryLabel}>Time</span>
                  <span className={styles.summaryValue}>{selectedTime ? selectedTime.time : 'Not selected'}</span>
                </div>
              </div>
            </div>

            <div className={styles.policyCard}>
              <h3 className={styles.infoTitle}>📋 Dining Policies</h3>
              <ul className={styles.policyList}>
                {[
                  'Reservations held for 15 minutes after the booked time.',
                  'Please call if your group size changes.',
                  'For parties of 10+, contact us directly.',
                  'Dress code: Smart casual.',
                  'Outside food and beverages not permitted.',
                  'Cancellations accepted up to 2 hours before booking.',
                ].map((policy, i) => (
                  <li key={i} className={styles.policyItem}>
                    <span className={styles.policyDot}>•</span>
                    {policy}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
