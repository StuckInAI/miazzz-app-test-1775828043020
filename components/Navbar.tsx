'use client';
import { useState } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          🍽️ <span>Maiz</span>
        </Link>

        <div className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ''}`}>
          <Link href="/" className={styles.navLink}>Home</Link>
          <Link href="/menu" className={styles.navLink}>Restaurants</Link>
          <Link href="/reservation" className={styles.navLink}>Reserve</Link>
          <Link href="#" className={styles.navLink}>Deals</Link>
        </div>

        <div className={styles.navActions}>
          <button className={styles.signInBtn}>Sign In</button>
          <Link href="/menu" className={styles.orderBtn}>Order Now</Link>
          <button
            className={styles.menuToggle}
            onClick={() => setMenuOpen(prev => !prev)}
            aria-label="Toggle menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </nav>
  );
}
