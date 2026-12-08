import { useState } from 'react'
import './App.css'

const whatsapp = (message) =>
  'https://wa.me/917668349805?text=' + encodeURIComponent(message)

const mapLink =
  'https://www.google.com/maps/search/?api=1&query=Near+Sharma+Atta+Chakki+Chaufula+Chauraha+Kathgodam+Bypass+Road+Haldwani+Nainital+Uttarakhand'

const photo = (id) =>
  'https://images.unsplash.com/' + id + '?auto=format&fit=crop&w=900&q=85'

const menuItems = [

  // Indian Main Course
  { name: 'Paneer Kadai', category: 'Indian Main Course', price: 160, image: 'photo-1631452180519-c014fe946bc7' },
  { name: 'Paneer Handi', category: 'Indian Main Course', price: 160, image: 'photo-1603894584373-5ac82b2ae398' },
  { name: 'Paneer Lawabdar', category: 'Indian Main Course', price: 160, image: 'photo-1547592166-23ac45744acd' },
  { name: 'Paneer Butter Masala', category: 'Indian Main Course', price: 180, image: 'photo-1559847844-5315695dadae' },
  { name: 'Paneer Do Pyaza', category: 'Indian Main Course', price: 160, image: 'photo-1604908176997-125f25cc6f3d' },
  { name: 'Kaju Masala', category: 'Indian Main Course', price: 180, image: 'photo-1626132647523-66f5bf380027' },
  { name: 'Kaju Paneer Mix', category: 'Indian Main Course', price: 170, image: 'photo-1576618148400-f54bed99fcfd' },
  { name: 'Aloo Jeera', category: 'Indian Main Course', price: 70, image: 'photo-1512621776951-a57141f2eefd' },
  { name: 'Mix Veg', category: 'Indian Main Course', price: 120, image: 'photo-1546069901-ba9599a7e63c' },
  { name: 'Chana Mix', category: 'Indian Main Course', price: 120, image: 'photo-1516684732162-798a0062be99' },
  { name: 'Veg Kolhapuri', category: 'Indian Main Course', price: 130, image: 'photo-1540189549336-e6e99c3679fe' },

  // Non-Veg
  { name: 'Chicken Kadai', category: 'Non-Veg', price: 180, image: 'photo-1603894584373-5ac82b2ae398' },
  { name: 'Chicken Curry', category: 'Non-Veg', price: 170, image: 'photo-1565557623262-b51c2513a641' },
  { name: 'Handi Chicken', category: 'Non-Veg', price: 180, image: 'photo-1603894584373-5ac82b2ae398' },
  { name: 'Murg Lawabdar', category: 'Non-Veg', price: 180, image: 'photo-1565557623262-b51c2513a641' },
  { name: 'Egg Curry', category: 'Non-Veg', price: 120, image: 'photo-1601050690597-df0568f70950' },

  // Roti
  { name: 'Tawa Roti Plain', category: 'Roti', price: 8, image: 'photo-1610057099431-d73a1c9d2f2f' },
  { name: 'Tawa Roti Butter', category: 'Roti', price: 10, image: 'photo-1516684732162-798a0062be99' },
  { name: 'Reshmi Paratha', category: 'Roti', price: 15, image: 'photo-1604908176997-125f25cc6f3d' },

  // Rice & Dal
  { name: 'Steam Rice', category: 'Rice & Dal', price: 50, image: 'photo-1512058564366-18510be2db19' },
  { name: 'Jeera Rice', category: 'Rice & Dal', price: 60, image: 'photo-1603133872878-684f208fb84b' },
  { name: 'Veg Fried Rice', category: 'Rice & Dal', price: 60, image: 'photo-1516684732162-798a0062be99' },
  { name: 'Chicken Fried Rice', category: 'Rice & Dal', price: 70, image: 'photo-1603133872878-684f208fb84b' },
  { name: 'Chicken Rice', category: 'Rice & Dal', price: 80, image: 'photo-1512058564366-18510be2db19' },
  { name: 'Chicken Biryani', category: 'Rice & Dal', price: 120, image: 'photo-1563379091339-03246963d96c' },
  { name: 'Egg Rice', category: 'Rice & Dal', price: 60, image: 'photo-1603133872878-684f208fb84b' },
  { name: 'Veg Pulao', category: 'Rice & Dal', price: 60, image: 'photo-1516684732162-798a0062be99' },
  { name: 'Paneer Pulao', category: 'Rice & Dal', price: 70, image: 'photo-1631452180519-c014fe946bc7' },
  { name: 'Masala Rice', category: 'Rice & Dal', price: 60, image: 'photo-1512058564366-18510be2db19' },
  { name: 'Dal Fry', category: 'Rice & Dal', price: 70, image: 'photo-1547592166-23ac45744acd' },
  { name: 'Dal Tadka', category: 'Rice & Dal', price: 80, image: 'photo-1547592180-85f173990554' },

  // Dosa & Uttapam
  { name: 'Plain Dosa', category: 'Dosa & Uttapam', price: 50, image: 'photo-1668236543090-82eba5ee5976' },
  { name: 'Masala Dosa', category: 'Dosa & Uttapam', price: 70, image: 'photo-1668236543090-82eba5ee5976' },
  { name: 'Plain Uttapam', category: 'Dosa & Uttapam', price: 50, image: 'photo-1540189549336-e6e99c3679fe' },
  { name: 'Masala Uttapam', category: 'Dosa & Uttapam', price: 70, image: 'photo-1512621776951-a57141f2eefd' },
  { name: 'Onion Uttapam', category: 'Dosa & Uttapam', price: 60, image: 'photo-1546069901-ba9599a7e63c' },

  // Appetizers
  { name: 'Roasted Papad', category: 'Appetizers', price: 10, image: 'photo-1601050690597-df0568f70950' },
  { name: 'Fried Papad', category: 'Appetizers', price: 15, image: 'photo-1516684732162-798a0062be99' },
  { name: 'Fried Masala Papad', category: 'Appetizers', price: 20, image: 'photo-1540189549336-e6e99c3679fe' },
  { name: 'Cheese Masala Papad', category: 'Appetizers', price: 25, image: 'photo-1546069901-ba9599a7e63c' },
  { name: 'French Fries', category: 'Appetizers', price: 30, image: 'photo-1573080496219-bb080dd4f877' },
  { name: 'French Masala Fries', category: 'Appetizers', price: 40, image: 'photo-1573080496219-bb080dd4f877' },

  // Veg Starters
  { name: 'Paneer Chilly Dry / Gravy', category: 'Veg Starters', price: 150, image: 'photo-1604908176997-125f25cc6f3d' },
  { name: 'Paneer Manchurian Dry / Gravy', category: 'Veg Starters', price: 150, image: 'photo-1559847844-5315695dadae' },
  { name: 'Veg Manchurian Dry', category: 'Veg Starters', price: 90, image: 'photo-1546069901-ba9599a7e63c' },

  // Non-Veg Starters
  { name: 'Chicken Chilly Dry / Gravy', category: 'Non-Veg Starters', price: 170, image: 'photo-1603894584373-5ac82b2ae398' },
  { name: 'Chicken Manchurian Dry / Gravy', category: 'Non-Veg Starters', price: 170, image: 'photo-1565557623262-b51c2513a641' },
  { name: 'Chicken Lollypop', category: 'Non-Veg Starters', price: 180, image: 'photo-1603894584373-5ac82b2ae398' },

  // Soups
  { name: 'Manchow Soup - Veg', category: 'Soup', price: 30, image: 'photo-1547592180-85f173990554' },
  { name: 'Manchow Soup - Non-Veg', category: 'Soup', price: 40, image: 'photo-1547592166-23ac45744acd' },
  { name: 'Hot & Sour Soup - Veg', category: 'Soup', price: 30, image: 'photo-1547592180-85f173990554' },
  { name: 'Hot & Sour Soup - Non-Veg', category: 'Soup', price: 40, image: 'photo-1559847844-5315695dadae' },
  { name: 'Lemon Coriander Soup - Veg', category: 'Soup', price: 30, image: 'photo-1546069901-ba9599a7e63c' },
  { name: 'Lemon Coriander Soup - Non-Veg', category: 'Soup', price: 40, image: 'photo-1565557623262-b51c2513a641' },

  // Noodles
  { name: 'Hakka Noodles', category: 'Noodles', price: 50, image: 'photo-1585032226651-759b368d7246' },
  { name: 'Veg Noodles', category: 'Noodles', price: 60, image: 'photo-1603133872878-684f208fb84b' },
  { name: 'Veg Schezwan Noodles', category: 'Noodles', price: 60, image: 'photo-1516684732162-798a0062be99' },

  // Momos
  { name: 'Veg Momos (8 PC)', category: 'Momos', price: 60, image: 'photo-1563245372-f21724e3856d' },
  { name: 'Chicken Momos (8 PC)', category: 'Momos', price: 80, image: 'photo-1563245372-f21724e3856d' },

  // Breakfast
  { name: 'Aloo Paratha', category: 'Breakfast', price: 30, image: 'photo-1610057099431-d73a1c9d2f2f' },
  { name: 'Paneer Paratha', category: 'Breakfast', price: 40, image: 'photo-1631452180519-c014fe946bc7' },
  { name: 'Mix Paratha', category: 'Breakfast', price: 35, image: 'photo-1604908176997-125f25cc6f3d' },
  { name: 'Bread Omelet', category: 'Breakfast', price: 30, image: 'photo-1525351484163-7529414344d8' },
  { name: 'Samosa', category: 'Breakfast', price: 15, image: 'photo-1601050690597-df0568f70950' },
  { name: 'Chhola Samosa', category: 'Breakfast', price: 30, image: 'photo-1626132647523-66f5bf380027' },
  { name: 'Tea', category: 'Breakfast', price: 15, image: 'photo-1544787219-7f47ccb76574' },
  { name: 'Coffee', category: 'Breakfast', price: 20, image: 'photo-1509042239860-f550ce710b93' },
  { name: 'Veg Sandwich', category: 'Breakfast', price: 30, image: 'photo-1525351484163-7529414344d8' },
  { name: 'Veg Cheese Sandwich', category: 'Breakfast', price: 40, image: 'photo-1568901346375-23c9450c58cd' },

  // Beverages
  { name: 'Water', category: 'Beverages', price: 20, image: 'photo-1548839140-29a749e1cf4d' },
  { name: 'Lassi', category: 'Beverages', price: 60, image: 'photo-1544145945-f90425340c7e' },
  { name: 'Butter Milk', category: 'Beverages', price: 25, image: 'photo-1572490122747-3968b75cc699' },
  { name: 'Cold Drink', category: 'Beverages', price: null, image: 'photo-1513558161293-cdaf765edfd4' },
  { name: 'Mojito', category: 'Beverages', price: 60, image: 'photo-1513558161293-cdaf765edfd4' },
  { name: 'Banana Shake', category: 'Beverages', price: 70, image: 'photo-1572490122747-3968b75cc699' },
  { name: 'Vanilla Shake', category: 'Beverages', price: 60, image: 'photo-1461023058943-07fcbe16d735' },
  { name: 'Cold Coffee', category: 'Beverages', price: 60, image: 'photo-1461023058943-07fcbe16d735' },
  { name: 'Fresh Lemon Soda', category: 'Beverages', price: 50, image: 'photo-1513558161293-cdaf765edfd4' },

  // Salads & Raita
  { name: 'Cucumber Salad', category: 'Salad & Raita', price: 30, image: 'photo-1512621776951-a57141f2eefd' },
  { name: 'Kachumber Salad', category: 'Salad & Raita', price: 60, image: 'photo-1540189549336-e6e99c3679fe' },
  { name: 'Mix Salad', category: 'Salad & Raita', price: 60, image: 'photo-1546069901-ba9599a7e63c' },
  { name: 'Green Salad', category: 'Salad & Raita', price: 60, image: 'photo-1512621776951-a57141f2eefd' },
  { name: 'Plain Curd', category: 'Salad & Raita', price: 40, image: 'photo-1488477181946-6428a0291777' },
  { name: 'Boondi Raita', category: 'Salad & Raita', price: 30, image: 'photo-1544145945-f90425340c7e' },
  { name: 'Mix Veg Raita', category: 'Salad & Raita', price: 50, image: 'photo-1547592166-23ac45744acd' },

  // Desserts
  { name: 'Vanilla Ice Cream (1 Scoop)', category: 'Desserts', price: 20, image: 'photo-1501446529957-6226bd447c46' },
  { name: 'Gulab Jamun (1 PC)', category: 'Desserts', price: 20, image: 'photo-1666190092159-3b3a8b3a6b0d' },

  // Thalis
  { name: 'Special Veg Thali', category: 'Thali', price: 100, image: 'photo-1546833999-b9f581a1996d' },
  { name: 'Special Non-Veg Thali', category: 'Thali', price: 130, image: 'photo-1603894584373-5ac82b2ae398' },

].map((item, index) => ({
  ...item,
  id: String(index),
  image: photo(item.image),
}))

const categories = [

  'All',
  'Indian Main Course',
  'Non-Veg',
  'Roti',
  'Rice & Dal',
  'Dosa & Uttapam',
  'Appetizers',
  'Veg Starters',
  'Non-Veg Starters',
  'Soup',
  'Noodles',
  'Momos',
  'Breakfast',
  'Beverages',
  'Salad & Raita',
  'Desserts',
  'Thali'
]

function App() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [cart, setCart] = useState({})
  const [showAllDishes, setShowAllDishes] = useState(false)

  const filteredItems = activeCategory === 'All'
    ? menuItems
    : menuItems.filter((item) => item.category === activeCategory)

  const visibleItems = showAllDishes ? filteredItems : filteredItems.slice(0, 12)

  const addToCart = (id) => {
    setCart((previous) => ({
      ...previous,
      [id]: (previous[id] || 0) + 1,
    }))
  }

  const updateQuantity = (id, change) => {
    setCart((previous) => {
      const updated = { ...previous }
      const next = (updated[id] || 0) + change
      if (next <= 0) delete updated[id]
      else updated[id] = next
      return updated
    })
  }

  const cartItems = Object.entries(cart)
    .map(([id, quantity]) => ({
      item: menuItems.find((item) => item.id === id),
      quantity,
    }))
    .filter((entry) => entry.item)

  const cartCount = cartItems.reduce((total, entry) => total + entry.quantity, 0)
  const hasUnpricedItems = cartItems.some(({ item }) => item.price === null)
  const cartTotal = cartItems.reduce(
    (total, { item, quantity }) => total + (item.price ?? 0) * quantity,
    0,
  )

  const orderLines = cartItems.map(({ item, quantity }) => {
    const priceText = item.price === null
      ? 'Price to be confirmed'
      : '₹' + (item.price * quantity)
    return item.name + ' x ' + quantity + ' - ' + priceText
  }).join('\n')

  const orderMessage = "Hello Soni's Restaurant! I want to order:\n" + orderLines +
    (hasUnpricedItems
      ? '\nKnown subtotal (excluding unpriced items): ₹' + cartTotal + '\nPlease confirm the final total.'
      : '\nGrand Total: ₹' + cartTotal)

  return (
    <div className="site-shell">
      <header className="top-header" id="home">
        <div className="header-pattern" />
        <div className="hero-photo" aria-hidden="true" />
        <div className="header-inner">
          <div className="brand-mark">SR</div>
          <p className="header-kicker">WELCOME TO</p>
          <h1>Soni's Restaurant</h1>
          <p className="header-tagline">Kathgodam, Haldwani • Authentic Taste, Made with Love</p>
          <div className="header-pills">
            <span>✦ Freshly Prepared</span>
            <span>✦ Family Restaurant</span>
          </div>
        </div>
      </header>

      <main className="main-content">
        <section className="quick-actions" aria-label="Quick actions">
          <a className="action-card" href="tel:7668349805">
            <span className="action-icon call-icon">☎</span>
            <strong>Call Karo</strong>
            <small>7668349805</small>
          </a>
          <a className="action-card featured-action" href={whatsapp('Hello! I want to order food.') } target="_blank" rel="noreferrer">
            <span className="action-icon whatsapp-icon">◉</span>
            <strong>WhatsApp Pe</strong>
            <strong>Order Karo</strong>
          </a>
          <a className="action-card" href={mapLink} target="_blank" rel="noreferrer">
            <span className="action-icon map-icon">⌖</span>
            <strong>Rasta Dekho</strong>
            <small>Get directions</small>
          </a>
        </section>

        <section className="section-block thali-section" aria-labelledby="thali-title">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">MADE WITH LOVE</span>
              <h2 id="thali-title">Hamari Special Thalis <span>✨</span></h2>
            </div>
            <a href="#menu" className="text-link">Full Menu</a>
          </div>
          <div className="thali-grid">
            <article className="thali-card featured-thali">
              <span className="best-seller-badge">HOUSE SPECIAL</span>
              <img src={photo('photo-1546833999-b9f581a1996d')} alt="Special vegetarian thali" />
              <div className="thali-info">
                <span className="food-dot veg-dot" />
                <div className="thali-title-wrap">
                  <h3>Veg Thali</h3>
                  <strong className="price">₹100</strong>
                </div>
                <p>Paneer Sabji • Veg Sabji • Rice • Dal • 4 Tawa Roti • Papad • Salad • Pickle</p>
                <a className="order-button" href={whatsapp('I want to order Special Veg Thali - ₹100.')} target="_blank" rel="noreferrer">➜ Order Now</a>
              </div>
            </article>
            <article className="thali-card featured-thali">
              <span className="best-seller-badge">SPECIAL THALI</span>
              <img src={photo('photo-1603894584373-5ac82b2ae398')} alt="Special non-vegetarian thali" />
              <div className="thali-info">
                <span className="food-dot nonveg-dot" />
                <div className="thali-title-wrap">
                  <h3>Non-Veg Thali</h3>
                  <strong className="price">₹130</strong>
                </div>
                <p>Chicken (3 pieces) • Veg Sabji • Rice • Dal • 4 Tawa Roti • Papad • Salad • Pickle</p>
                <a className="order-button" href={whatsapp('I want to order Special Non-Veg Thali - ₹130.')} target="_blank" rel="noreferrer">➜ Order Now</a>
              </div>
            </article>
          </div>
        </section>

        <section className="info-panel">
          <div className="info-row">
            <span className="info-icon">◷</span>
            <div>
              <h3>Restaurant Timing</h3>
              <p>Please call us to confirm today's opening hours.</p>
              <a href="tel:7668349805">Call: 7668349805</a>
            </div>
          </div>
          <div className="info-divider" />
          <div className="info-row">
            <span className="info-icon">⌖</span>
            <div>
              <h3>Our Address</h3>
              <p>Near Sharma Atta Chakki, Chaufula Chauraha, Kathgodam Bypass Road, Haldwani, Nainital, Uttarakhand, India.</p>
              <a href={mapLink} target="_blank" rel="noreferrer">Open in Google Maps →</a>
            </div>
          </div>
        </section>

        <section className="section-block menu-section" id="menu">
          <div className="section-heading menu-heading">
            <div>
              <span className="section-eyebrow">FRESHLY PREPARED FOR YOU</span>
              <h2>Explore Our Menu</h2>
              <p>Choose your favourites and add them to your cart.</p>
            </div>
          </div>
          <div className="category-list">
            {categories.map((category) => (
              <button
                key={category}
                className={activeCategory === category ? 'category-chip active' : 'category-chip'}
                onClick={() => {
                  setActiveCategory(category)
                  setShowAllDishes(false)
                }}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="dish-grid">
            {visibleItems.map((item) => (
              <article className="dish-card" key={item.id}>
                {(['Paneer Butter Masala', 'Chicken Biryani', 'Veg Momos (8 PC)'].includes(item.name)) && <span className="dish-popular-badge">TRY THIS</span>}
                <img src={item.image} alt={item.name} loading="lazy" />
                <div className="dish-details">
                  <span className="dish-category">{item.category}</span>
                  <h3>{item.name}</h3>
                  <div className="dish-bottom">
                    <strong>{item.price === null ? 'Ask for price' : '₹' + item.price}</strong>
                    {cart[item.id] ? (
                      <div className="quantity-control">
                        <button aria-label="Decrease quantity" onClick={() => updateQuantity(item.id, -1)}>−</button>
                        <b>{cart[item.id]}</b>
                        <button aria-label="Increase quantity" onClick={() => updateQuantity(item.id, 1)}>+</button>
                      </div>
                    ) : (
                      <button className="add-button" onClick={() => addToCart(item.id)}>+ Add</button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredItems.length > 12 && (
            <button className="view-more-button" onClick={() => setShowAllDishes((value) => !value)}>
              {showAllDishes ? 'View Less ↑' : 'View More ↓'}
            </button>
          )}

          <div className="cart-panel" id="cart">
            <div className="cart-heading">
              <h2>🛒 Your Cart</h2>
              <span>{cartCount} items</span>
            </div>
            {cartItems.length === 0 ? (
              <p className="empty-cart">Your cart is empty. Add your favourite dishes!</p>
            ) : (
              <>
                {cartItems.map(({ item, quantity }) => (
                  <div className="cart-line" key={item.id}>
                    <div>
                      <strong>{item.name}</strong>
                      <small>{item.price === null ? 'Price to be confirmed' : '₹' + item.price + ' × ' + quantity + ' = ₹' + (item.price * quantity)}</small>
                    </div>
                    <div className="quantity-control">
                      <button onClick={() => updateQuantity(item.id, -1)}>−</button>
                      <b>{quantity}</b>
                      <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                    </div>
                  </div>
                ))}
                <div className="cart-total">
                  <span>{hasUnpricedItems ? 'Known subtotal' : 'Grand total'}</span>
                  <strong>₹{cartTotal}</strong>
                </div>
                {hasUnpricedItems && <p className="price-note">Cold Drink price will be confirmed by the restaurant.</p>}
                <a className="order-button cart-order" href={whatsapp(orderMessage)} target="_blank" rel="noreferrer">Order Cart on WhatsApp →</a>
              </>
            )}
          </div>
        </section>

        <section className="party-banner">
          <div>
            <span className="section-eyebrow">CELEBRATE WITH US</span>
            <h2>Parties & Small Functions</h2>
            <p>Kitty parties, birthdays and small functions. Contact us for details.</p>
          </div>
          <a href={whatsapp('Hello! Please share details for party and small function orders.')} target="_blank" rel="noreferrer">Enquire Now →</a>
        </section>

        <section className="review-invite">
          <span className="section-eyebrow">YOUR WORDS MATTER</span>
          <h2>Enjoyed your meal?</h2>
          <p>We would love to hear your feedback. Share your experience and help us serve you better.</p>
          <a href="https://www.google.com/maps/search/?api=1&query=Soni%27s+Restaurant+Haldwani" target="_blank" rel="noreferrer">Share Your Feedback ↗</a>
        </section>

        <section className="delivery-note">
          <h2>🚚 Home Delivery</h2>
          <p>Within 3 KM: Free delivery on orders ₹100+.</p>
          <p>Beyond 3 KM: Free delivery on orders ₹300+.</p>
        </section>

        <section className="contact-section" id="profile">
          <span className="section-eyebrow">WE ARE HAPPY TO HELP</span>
          <h2>Contact Soni's Restaurant</h2>
          <p>Call or WhatsApp us for orders, timings and enquiries.</p>
          <div className="contact-actions">
            <a href="tel:7668349805">☎ Call 7668349805</a>
            <a href={whatsapp('Hello Soni’s Restaurant!')} target="_blank" rel="noreferrer">WhatsApp Us</a>
          </div>
        </section>
      </main>

      <a className="floating-whatsapp" href={whatsapp('Hello Soni’s Restaurant! I would like to place an order.')} target="_blank" rel="noreferrer" aria-label="Chat with Soni's Restaurant on WhatsApp">
        <span aria-hidden="true">◉</span><b>Order on WhatsApp</b>
      </a>

      <nav className="bottom-nav" aria-label="Bottom navigation">
        <a href="#home" className="bottom-nav-item"><span>⌂</span><small>Home</small></a>
        <a href="#menu" className="bottom-nav-item"><span>☷</span><small>Menu</small></a>
        <a href="#profile" className="bottom-nav-item"><span>♙</span><small>Profile</small></a>
      </nav>

      <footer className="site-footer">
        <strong>SONI'S RESTAURANT</strong>
        <span>Taste The Tradition, Love Every Bite!</span>
      </footer>
    </div>
  )
}

export default App
