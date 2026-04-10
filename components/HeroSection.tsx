'use client';
import { useState } from 'react';
import styles from './HeroSection.module.css';
import { useRouter } from 'next/navigation';

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleSearch = () => {
    router.push('/menu');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <div className={styles.badge}>🔥 #1 Food Discovery App</div>
        <h1 className={styles.heroTitle}>
          Discover &amp; Order
          <span className={styles.highlight}> Amazing Food</span>
          <br />Near You
        </h1>
        <p className={styles.heroSubtitle}>
          Find the best restaurants, explore menus, make reservations,
          <br />and get food delivered to your door.
        </p>

        <div className={styles.searchContainer}>
          <div className={styles.searchBar}>
            <span className={styles.searchIcon}>🔍</span>
            <input
              className={styles.searchInput}
              type="text"
              placeholder="Search restaurants, cuisines, or dishes..."
              value={searchQuery}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <div className={styles.locationPill}>
              <span>📍 Islamabad</span>
            </div>
          </div>
          <div className={styles.searchActions}>
            <button className={styles.searchBtn} onClick={handleSearch}>Search</button>
            <button className={styles.exploreBtn} onClick={() => router.push('/menu')}>Explore</button>
          </div>
        </div>

        <div className={styles.heroStats}>
          <div className={styles.stat}>
            <span className={styles.statNumber}>500+</span>
            <span className={styles.statLabel}>Restaurants</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNumber}>50k+</span>
            <span className={styles.statLabel}>Happy Customers</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNumber}>4.9 ⭐</span>
            <span className={styles.statLabel}>Average Rating</span>
          </div>
        </div>
      </div>

      <div className={styles.heroVisual}>
        <div className={styles.foodGrid}>
          {['🍕', '🍣', '🌮', '🍔', '🥗', '🍜', '🍰', '🍛', '🥩'].map((emoji, i) => (
            <div key={i} className={`${styles.foodItem} ${styles[`foodItem${i}`]}`}>
              {emoji}
            </div>
          ))}
        </div>
        <div className={styles.floatingCard}>
          <span>⭐ 4.9</span>
          <span>La Bella Cucina</span>
          <span style={{ color: '#e85d04' }}>Order Now →</span>
        </div>
      </div>
    </section>
  );
}
