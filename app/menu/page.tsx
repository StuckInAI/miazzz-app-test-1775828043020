'use client';
import { useState } from 'react';
import styles from './menu.module.css';
import { MenuItem, CartItem } from '@/types';
import Link from 'next/link';

const menuItems: MenuItem[] = [
  { id: 1, name: 'Margherita Pizza', description: 'Fresh tomatoes, mozzarella, basil, olive oil', price: 1200, image: '🍕', category: 'Pizza', popular: true },
  { id: 2, name: 'Pepperoni Pizza', description: 'Classic pepperoni with cheese blend', price: 1450, image: '🍕', category: 'Pizza', popular: true },
  { id: 3, name: 'BBQ Chicken Pizza', description: 'Smoky BBQ sauce, grilled chicken, onions', price: 1550, image: '🍕', category: 'Pizza' },
  { id: 4, name: 'Bruschetta', description: 'Toasted bread with tomatoes and herbs', price: 650, image: '🥗', category: 'Cold Appetizers', popular: true },
  { id: 5, name: 'Caesar Salad', description: 'Romaine lettuce, croutons, parmesan', price: 850, image: '🥗', category: 'Cold Appetizers' },
  { id: 6, name: 'Caprese Salad', description: 'Buffalo mozzarella, tomatoes, basil', price: 950, image: '🥗', category: 'Cold Appetizers' },
  { id: 7, name: 'Fresh Lemonade', description: 'Freshly squeezed with mint', price: 350, image: '🍋', category: 'Beverages' },
  { id: 8, name: 'Iced Coffee', description: 'Cold brew with cream', price: 450, image: '☕', category: 'Beverages' },
  { id: 9, name: 'Sparkling Water', description: 'San Pellegrino 500ml', price: 250, image: '💧', category: 'Beverages' },
  { id: 10, name: 'Pasta Carbonara', description: 'Spaghetti, guanciale, egg, pecorino', price: 1100, image: '🍝', category: 'Full Menu', popular: true },
  { id: 11, name: 'Grilled Salmon', description: 'Atlantic salmon with seasonal veggies', price: 2200, image: '🐟', category: 'Full Menu' },
  { id: 12, name: 'Beef Steak', description: 'Premium beef with truffle butter', price: 3200, image: '🥩', category: 'Full Menu' },
];

const categories = ['All', 'Pizza', 'Cold Appetizers', 'Beverages', 'Full Menu'];

type OrderType = 'delivery' | 'dinein' | 'pickup';

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderType, setOrderType] = useState<OrderType>('delivery');
  const [activeTab, setActiveTab] = useState('menu');

  const filteredItems = activeCategory === 'All' ? menuItems : menuItems.filter(i => i.category === activeCategory);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(c => c.item.id === item.id);
      if (existing) {
        return prev.map(c => c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: number) => {
    setCart(prev => {
      const existing = prev.find(c => c.item.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map(c => c.item.id === itemId ? { ...c, quantity: c.quantity - 1 } : c);
      }
      return prev.filter(c => c.item.id !== itemId);
    });
  };

  const getQuantity = (itemId: number) => {
    const found = cart.find(c => c.item.id === itemId);
    return found ? found.quantity : 0;
  };

  const subtotal = cart.reduce((sum, c) => sum + c.item.price * c.quantity, 0);
  const vat = Math.round(subtotal * 0.05);
  const serviceFee = 150;
  const total = subtotal + vat + serviceFee;

  const checkoutPath = orderType === 'dinein' ? '/checkout/dine-in' : '/checkout/delivery';

  return (
    <div className={styles.page}>
      {/* Restaurant Header */}
      <div className={styles.restaurantHeader}>
        <div className={styles.restaurantBg}>
          <div className={styles.restaurantInfo}>
            <div className={styles.restaurantMeta}>
              <span className={styles.restaurantEmoji}>🍕</span>
              <div>
                <h1 className={styles.restaurantName}>La Bella Cucina</h1>
                <div className={styles.restaurantDetails}>
                  <span>⭐ 4.8 (2.3k reviews)</span>
                  <span>•</span>
                  <span>📍 Blue Area, Islamabad</span>
                  <span>•</span>
                  <span>🍝 Italian, Pizza</span>
                  <span>•</span>
                  <span>💰 $$ - $$$</span>
                </div>
              </div>
            </div>
            <div className={styles.restaurantActions}>
              <button className={styles.actionBtn}>❤️ Save</button>
              <button className={styles.actionBtn}>📤 Share</button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className={styles.tabsBar}>
        <div className="container">
          <div className={styles.tabs}>
            {['menu', 'reserve', 'info'].map(tab => (
              <button
                key={tab}
                className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === 'menu' ? '📋 Menu' : tab === 'reserve' ? '📅 Reserve Table' : 'ℹ️ Restaurant Info'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {activeTab === 'menu' && (
        <div className="container">
          <div className={styles.menuLayout}>
            {/* Left - Menu */}
            <div className={styles.menuMain}>
              {/* Order Type */}
              <div className={styles.orderTypeSection}>
                <h3 className={styles.sectionLabel}>Order Type</h3>
                <div className={styles.orderTypes}>
                  {(['delivery', 'dinein', 'pickup'] as OrderType[]).map(type => (
                    <button
                      key={type}
                      className={`${styles.orderTypeBtn} ${orderType === type ? styles.orderTypeActive : ''}`}
                      onClick={() => setOrderType(type)}
                    >
                      {type === 'delivery' ? '🚚 Delivery' : type === 'dinein' ? '🍽️ Dine-In' : '🛍️ Pickup'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div className={styles.categoryTabs}>
                {categories.map(cat => (
                  <button
                    key={cat}
                    className={`${styles.catBtn} ${activeCategory === cat ? styles.catBtnActive : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Items */}
              <div className={styles.itemsGrid}>
                {filteredItems.map(item => {
                  const qty = getQuantity(item.id);
                  return (
                    <div key={item.id} className={styles.menuCard}>
                      <div className={styles.menuItemEmoji}>{item.image}</div>
                      <div className={styles.menuItemInfo}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <h4 className={styles.menuItemName}>{item.name}</h4>
                          {item.popular && <span className={styles.popularBadge}>Popular</span>}
                        </div>
                        <p className={styles.menuItemDesc}>{item.description}</p>
                        <div className={styles.menuItemFooter}>
                          <span className={styles.menuItemPrice}>PKR {item.price.toLocaleString()}</span>
                          <div className={styles.quantityControl}>
                            {qty > 0 ? (
                              <>
                                <button className={styles.qtyBtn} onClick={() => removeFromCart(item.id)}>−</button>
                                <span className={styles.qtyNum}>{qty}</span>
                              </>
                            ) : null}
                            <button className={styles.qtyBtnAdd} onClick={() => addToCart(item)}>+</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right - Cart */}
            <div className={styles.cartPanel}>
              <h3 className={styles.cartTitle}>🛒 Your Order</h3>
              {cart.length === 0 ? (
                <div className={styles.emptyCart}>
                  <span style={{ fontSize: '48px' }}>🍽️</span>
                  <p>Your cart is empty</p>
                  <p style={{ fontSize: '13px', color: '#999' }}>Add items from the menu</p>
                </div>
              ) : (
                <>
                  <div className={styles.cartItems}>
                    {cart.map(c => (
                      <div key={c.item.id} className={styles.cartItem}>
                        <div className={styles.cartItemInfo}>
                          <span className={styles.cartItemEmoji}>{c.item.image}</span>
                          <div>
                            <p className={styles.cartItemName}>{c.item.name}</p>
                            <p className={styles.cartItemPrice}>PKR {c.item.price.toLocaleString()}</p>
                          </div>
                        </div>
                        <div className={styles.cartQty}>
                          <button className={styles.qtyBtn} onClick={() => removeFromCart(c.item.id)}>−</button>
                          <span>{c.quantity}</span>
                          <button className={styles.qtyBtn} onClick={() => addToCart(c.item)}>+</button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className={styles.cartSummary}>
                    <div className={styles.summaryRow}>
                      <span>Subtotal</span>
                      <span>PKR {subtotal.toLocaleString()}</span>
                    </div>
                    <div className={styles.summaryRow}>
                      <span>VAT (5%)</span>
                      <span>PKR {vat.toLocaleString()}</span>
                    </div>
                    <div className={styles.summaryRow}>
                      <span>Service Fee</span>
                      <span>PKR {serviceFee.toLocaleString()}</span>
                    </div>
                    <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
                      <span>Total</span>
                      <span>PKR {total.toLocaleString()}</span>
                    </div>
                  </div>
                  <Link href={checkoutPath} className={styles.checkoutBtn}>
                    Confirm Payment &amp; Address →
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'reserve' && (
        <div className="container" style={{ padding: '40px 24px' }}>
          <Link href="/reservation" className="btn-primary" style={{ display: 'inline-flex' }}>
            📅 Go to Table Reservation
          </Link>
        </div>
      )}

      {activeTab === 'info' && (
        <div className="container" style={{ padding: '40px 24px' }}>
          <div style={{ maxWidth: '600px' }}>
            <h2 style={{ marginBottom: '24px', fontSize: '24px', fontWeight: '700' }}>Restaurant Information</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { label: '📍 Address', value: 'Shop 12, Blue Area, Islamabad, Pakistan' },
                { label: '⏰ Hours', value: 'Mon-Sun: 11:00 AM - 11:00 PM' },
                { label: '📞 Phone', value: '+92 300 1234567' },
                { label: '📧 Email', value: 'info@labellacucina.pk' },
                { label: '🚗 Parking', value: 'Available in basement' },
                { label: '♿ Accessibility', value: 'Wheelchair accessible' },
              ].map(info => (
                <div key={info.label} style={{ background: '#f8f9fa', padding: '16px', borderRadius: '12px' }}>
                  <p style={{ fontWeight: '600', color: '#1a1a2e', marginBottom: '4px' }}>{info.label}</p>
                  <p style={{ color: '#666' }}>{info.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
