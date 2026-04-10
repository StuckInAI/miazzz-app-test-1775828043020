import styles from './RestaurantGrid.module.css';
import Link from 'next/link';
import { Restaurant } from '@/types';

const restaurants: Restaurant[] = [
  { id: 1, name: 'La Bella Cucina', rating: 4.8, reviews: 2340, cuisine: 'Italian', priceRange: '$$', distance: '0.8 km', image: '🍕', tags: ['Pizza', 'Pasta', 'Dine-in'], isOpen: true, deliveryTime: '25-35 min' },
  { id: 2, name: 'Sakura Sushi Bar', rating: 4.7, reviews: 1890, cuisine: 'Japanese', priceRange: '$$$', distance: '1.2 km', image: '🍣', tags: ['Sushi', 'Ramen', 'Sake'], isOpen: true, deliveryTime: '30-45 min' },
  { id: 3, name: 'Burger Republic', rating: 4.5, reviews: 3200, cuisine: 'American', priceRange: '$', distance: '0.5 km', image: '🍔', tags: ['Burgers', 'Fries', 'Shakes'], isOpen: true, deliveryTime: '15-25 min' },
  { id: 4, name: 'Spice Garden', rating: 4.6, reviews: 1560, cuisine: 'Indian', priceRange: '$$', distance: '1.8 km', image: '🍛', tags: ['Curry', 'Biryani', 'Naan'], isOpen: false, deliveryTime: '35-50 min' },
  { id: 5, name: 'Green Bowl', rating: 4.4, reviews: 890, cuisine: 'Healthy', priceRange: '$$', distance: '0.9 km', image: '🥗', tags: ['Salads', 'Bowls', 'Vegan'], isOpen: true, deliveryTime: '20-30 min' },
  { id: 6, name: 'Noodle House', rating: 4.7, reviews: 2100, cuisine: 'Chinese', priceRange: '$', distance: '1.4 km', image: '🍜', tags: ['Noodles', 'Dim Sum', 'Dumplings'], isOpen: true, deliveryTime: '25-40 min' },
];

export default function RestaurantGrid() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <div>
            <h2 className="section-title">🏆 Top Restaurants Near You</h2>
            <p className="section-subtitle">Handpicked by our food experts in Islamabad</p>
          </div>
          <Link href="/menu" className={styles.viewAll}>View All →</Link>
        </div>

        <div className={styles.grid}>
          {restaurants.map(restaurant => (
            <div key={restaurant.id} className={styles.card}>
              <div className={styles.cardImage}>
                <span className={styles.restaurantEmoji}>{restaurant.image}</span>
                <div className={styles.cardBadges}>
                  {restaurant.isOpen ? (
                    <span className={styles.openBadge}>Open Now</span>
                  ) : (
                    <span className={styles.closedBadge}>Closed</span>
                  )}
                </div>
                <div className={styles.deliveryBadge}>
                  🚚 {restaurant.deliveryTime}
                </div>
              </div>

              <div className={styles.cardContent}>
                <div className={styles.cardHeader}>
                  <h3 className={styles.restaurantName}>{restaurant.name}</h3>
                  <div className={styles.rating}>
                    <span className="star">⭐</span>
                    <span className={styles.ratingNum}>{restaurant.rating}</span>
                    <span className={styles.reviewCount}>({restaurant.reviews.toLocaleString()})</span>
                  </div>
                </div>

                <div className={styles.cardMeta}>
                  <span className={styles.cuisine}>{restaurant.cuisine}</span>
                  <span className={styles.dot}>•</span>
                  <span className={styles.price}>{restaurant.priceRange}</span>
                  <span className={styles.dot}>•</span>
                  <span className={styles.distance}>📍 {restaurant.distance}</span>
                </div>

                <div className={styles.tags}>
                  {restaurant.tags.map(tag => (
                    <span key={tag} className={styles.tag}>{tag}</span>
                  ))}
                </div>

                <div className={styles.cardActions}>
                  <Link href="/menu" className={styles.orderBtn}>Order Now</Link>
                  <Link href="/reservation" className={styles.reserveBtn}>Reserve Table</Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Spotlight Section */}
        <div className={styles.spotlight}>
          <div className={styles.spotlightHeader}>
            <h2 className="section-title">✨ Maiz Spotlight</h2>
            <p className="section-subtitle">Featured restaurants you must try</p>
          </div>
          <div className={styles.spotlightCards}>
            {[
              { title: 'Dinner Spots', emoji: '🌙', desc: 'Perfect ambiance for evening dining', count: '45 restaurants' },
              { title: 'Brunch Spots', emoji: '☀️', desc: 'Start your weekend right', count: '32 restaurants' },
              { title: 'Hot on Maiz', emoji: '🔥', desc: 'Trending this week', count: '28 restaurants' },
              { title: 'Most Reviewed', emoji: '⭐', desc: 'Loved by our community', count: '60 restaurants' },
            ].map(item => (
              <Link key={item.title} href="/menu" className={styles.spotlightCard}>
                <div className={styles.spotlightEmoji}>{item.emoji}</div>
                <h4 className={styles.spotlightTitle}>{item.title}</h4>
                <p className={styles.spotlightDesc}>{item.desc}</p>
                <span className={styles.spotlightCount}>{item.count}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
