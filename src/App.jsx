
import { useState } from 'react'
import './App.css'

const whatsapp = (message) =>
  `https://wa.me/917668349805?text=${encodeURIComponent(message)}`

const mapLink =
  'https://www.google.com/maps/search/?api=1&query=Near+Sharma+Atta+Chakki+Chaufula+Chauraha+Kathgodam+Bypass+Road+Haldwani+Nainital+Uttarakhand'

const photo = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=85`

// Online photos only. No local image imports required.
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
  image: photo(item.image)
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
    : menuItems.filter(item => item.category === activeCategory)

  const visibleItems = showAllDishes
    ? filteredItems
    : filteredItems.slice(0, 15)

  const addToCart = (id) => {
    setCart(previous => ({
      ...previous,
      [id]: (previous[id] || 0) + 1
    }))
  }

  const updateQuantity = (id, change) => {
    setCart(previous => {
      const updated = { ...previous }
      const next = (updated[id] || 0) + change

      if (next <= 0) {
        delete updated[id]
      } else {
        updated[id] = next
      }

      return updated
    })
  }

  const cartItems = Object.entries(cart)
    .map(([id, quantity]) => ({
      item: menuItems.find(item => item.id === id),
      quantity
    }))
    .filter(entry => entry.item)

  const cartCount = cartItems.reduce(
    (total, entry) => total + entry.quantity,
    0
  )

  const hasUnpricedItems = cartItems.some(
    ({ item }) => item.price === null
  )

  const cartTotal = cartItems.reduce(
    (total, { item, quantity }) =>
      total + (item.price ?? 0) * quantity,
    0
  )

  const orderMessage = cartItems.map(({ item, quantity }) => {
    const priceText = item.price === null
      ? 'Price to be confirmed'
      : `₹${item.price * quantity}`

    return `${item.name} x ${quantity} - ${priceText}`
  }).join('\n')

  const finalOrderMessage =
    `Hello Soni's Restaurant! I want to order:\n${orderMessage}\n` +
    (hasUnpricedItems
      ? `Known subtotal (excluding items with unconfirmed prices): ₹${cartTotal}\nPlease confirm the final total.`
      : `Grand Total: ₹${cartTotal}`)

  return (
    <>
      <header className="navbar">
        <a href="#home" className="brand">
          <span className="brand-logo">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNqf3wFLhBT2RyF2_RAfL3ZLROtWOKItInSHB2GzEhhMCJGHDyMU0Y0AY&s=10"
              alt="Soni's Restaurant Logo"
              className="brand-logo-image"
            />
          </span>
          <span className="brand-name">SONI'S RESTAURANT</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#offers">Offers</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          className="nav-order-btn"
          href={whatsapp('Hello! I want to place an order.')}
          target="_blank"
          rel="noreferrer"
        >
          Order Now
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <div className="delivery-badge">🛵 FREE HOME DELIVERY</div>
          <p className="eyebrow">WELCOME TO SONI'S RESTAURANT</p>
          <h1>Taste The Tradition,<br />Love Every Bite!</h1>
          <p>
            Delicious food, authentic flavours and unforgettable dining
            experiences. Enjoy freshly prepared meals with us.
          </p>
          <div className="hero-buttons">
            <a href="#menu" className="primary-btn">Explore Menu</a>
            <a
              href={whatsapp('Hello! I want to order food.')}
              target="_blank"
              rel="noreferrer"
              className="secondary-btn"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="highlights">
        <div className="highlight-item">
          <span>🍽️</span>
          <h3>Fresh Food</h3>
          <p>Freshly prepared meals</p>
        </div>
        <div className="highlight-item">
          <span>👨‍🍳</span>
          <h3>Expert Chefs</h3>
          <p>Made with care and love</p>
        </div>
        <div className="highlight-item">
          <span>🛵</span>
          <h3>Home Delivery</h3>
          <p>Food delivered to your door</p>
        </div>
        <div className="highlight-item">
          <span>❤️</span>
          <h3>Great Taste</h3>
          <p>Flavours you will love</p>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-image">
          <img
            src={photo('photo-1555939594-58d7cb561ad1')}
            alt="Delicious restaurant food"
            loading="lazy"
          />
        </div>
        <div className="about-content">
          <p className="eyebrow">OUR STORY</p>
          <h2>Good Food, Great Memories</h2>
          <p>
            Welcome to Soni's Restaurant, where delicious food meets
            traditional taste. We believe every meal should be special.
            Our food is prepared with fresh ingredients and lots of care.
          </p>
          <p>
            Whether you are enjoying a family meal or ordering food at home,
            we are here to serve you with great taste and hospitality.
          </p>
          <h3>Meet Our Chefs</h3>
          <p>Bharat Soni • Mahesh Soni • Roshan Soni</p>
        </div>
      </section>

      <section className="menu-section" id="menu">
        <p className="eyebrow">FRESHLY PREPARED FOR YOU</p>
        <h2>Our Delicious Menu</h2>
        <p className="menu-intro">
          Choose your favourite meal and order directly on WhatsApp.
        </p>

        <div className="menu-grid">
          <div className="menu-card">
            <img
              src={photo('photo-1546833999-b9f581a1996d')}
              alt="Special vegetarian thali"
              loading="lazy"
            />
            <div className="menu-card-content">
              <span className="menu-tag">VEGETARIAN</span>
              <h3>Special Veg Thali</h3>
              <ul>
                <li>Paneer Sabji</li>
                <li>Veg Sabji</li>
                <li>Rice</li>
                <li>Dal</li>
                <li>4 Tawa Roti</li>
                <li>1 Papad</li>
                <li>Salad</li>
                <li>Pickle</li>
              </ul>
              <h2 className="menu-price">₹100</h2>
              <a
                className="menu-order-btn"
                href={whatsapp('I want to order Special Veg Thali - ₹100.')}
                target="_blank"
                rel="noreferrer"
              >
                Order Veg Thali →
              </a>
            </div>
          </div>

          <div className="menu-card">
            <img
              src={photo('photo-1603894584373-5ac82b2ae398')}
              alt="Special non-vegetarian thali"
              loading="lazy"
            />
            <div className="menu-card-content">
              <span className="menu-tag">NON-VEGETARIAN</span>
              <h3>Special Non-Veg Thali</h3>
              <ul>
                <li>Chicken – 3 Pieces</li>
                <li>Veg Sabji</li>
                <li>Rice</li>
                <li>Dal</li>
                <li>4 Tawa Roti</li>
                <li>1 Papad</li>
                <li>Salad</li>
                <li>Pickle</li>
              </ul>
              <h2 className="menu-price">₹130</h2>
              <a
                className="menu-order-btn"
                href={whatsapp('I want to order Special Non-Veg Thali - ₹130.')}
                target="_blank"
                rel="noreferrer"
              >
                Order Non-Veg Thali →
              </a>
            </div>
          </div>

          <div className="menu-card">
            <img
              src={photo('photo-1512621776951-a57141f2eefd')}
              alt="Lunch pack"
              loading="lazy"
            />
            <div className="menu-card-content">
              <span className="menu-tag">SPECIAL OFFER</span>
              <h3>Lunch Pack</h3>
              <p className="lunch-description">
                Enjoy a delicious and satisfying lunch at an affordable price.
              </p>
              <h2 className="menu-price">₹100</h2>
              <a
                className="menu-order-btn"
                href={whatsapp('I want to order the ₹100 Lunch Pack.')}
                target="_blank"
                rel="noreferrer"
              >
                Order Lunch Pack →
              </a>
            </div>
          </div>
        </div>

        <div className="other-menu-heading">
          <p className="eyebrow">EXPLORE OUR FOOD</p>
          <h2>More Delicious Choices</h2>
          <p>
            Explore our menu, choose your favourites and add them to your cart!
          </p>
        </div>

        <div className="menu-filters">
          {categories.map(category => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? 'filter-btn active'
                  : 'filter-btn'
              }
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
          {visibleItems.map(item => (
            <article className="dish-card" key={item.id}>
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.visibility = 'hidden'
                }}
              />

              <div className="dish-content">
                <span className="dish-category">{item.category}</span>
                <h3>{item.name}</h3>
                <p className="dish-price">
                  {item.price === null ? 'Ask for price' : `₹${item.price}`}
                </p>

                {cart[item.id] ? (
                  <div className="quantity-control">
                    <button onClick={() => updateQuantity(item.id, -1)}>−</button>
                    <strong>{cart[item.id]}</strong>
                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  </div>
                ) : (
                  <button
                    className="dish-add-btn"
                    onClick={() => addToCart(item.id)}
                  >
                    + Add
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>

        {filteredItems.length > 15 && (
          <div className="view-more-container">
            <button
              className="view-more-btn"
              onClick={() => setShowAllDishes(!showAllDishes)}
            >
              {showAllDishes ? 'View Less ↑' : 'View More ↓'}
            </button>
          </div>
        )}

        <div className="restaurant-cart">
          <h2>🛒 Your Cart ({cartCount} items)</h2>

          {cartItems.length === 0 ? (
            <p>Your cart is empty. Add your favourite dishes!</p>
          ) : (
            <>
              {cartItems.map(({ item, quantity }) => (
                <div className="cart-row" key={item.id}>
                  <span>
                    {item.name}
                    <br />
                    <small>
                      {item.price === null
                        ? 'Price to be confirmed'
                        : `₹${item.price} × ${quantity} = ₹${item.price * quantity}`}
                    </small>
                  </span>

                  <div className="quantity-control">
                    <button onClick={() => updateQuantity(item.id, -1)}>−</button>
                    <strong>{quantity}</strong>
                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  </div>
                </div>
              ))}

              <h3 className="cart-total">
                {hasUnpricedItems
                  ? `Known Subtotal: ₹${cartTotal} (excluding unpriced items)`
                  : `Grand Total: ₹${cartTotal}`}
              </h3>

              {hasUnpricedItems && (
                <p className="price-note">
                  Cold Drink price will be confirmed by the restaurant.
                </p>
              )}

              <a
                className="menu-order-btn cart-order-btn"
                href={whatsapp(finalOrderMessage)}
                target="_blank"
                rel="noreferrer"
              >
                Order Cart on WhatsApp →
              </a>
            </>
          )}
        </div>

        <p className="menu-disclaimer">
          All prices are in INR. Menu prices are subject to confirmation by the restaurant.
        </p>
      </section>

      <section className="offers-section" id="offers">
        <p className="eyebrow">SPECIAL DEALS</p>
        <h2>Offers You Will Love</h2>

        <div className="offers-grid">
          <div className="offer-card">
            <span>🍱</span>
            <h3>Lunch Pack</h3>
            <h2>₹100</h2>
            <p>Enjoy a satisfying lunch at an affordable price.</p>
            <a
              href={whatsapp('Hello! I want to order the ₹100 Lunch Pack.')}
              target="_blank"
              rel="noreferrer"
            >
              Order Now →
            </a>
          </div>

          <div className="offer-card">
            <span>🎉</span>
            <h3>Party Special</h3>
            <h2>Special Discounts</h2>
            <p>
              Kitty parties, birthday parties and small functions available.
            </p>
            <a
              href={whatsapp('Hello! Please share your party packages.')}
              target="_blank"
              rel="noreferrer"
            >
              Enquire Now →
            </a>
          </div>

          <div className="offer-card">
            <span>🛵</span>
            <h3>Free Delivery</h3>
            <h2>On Eligible Orders</h2>
            <p>Enjoy convenient food delivery at your doorstep.</p>
            <a href="#delivery">Know More →</a>
          </div>
        </div>
      </section>

      <section className="delivery-section" id="delivery">
        <p className="eyebrow">WE DELIVER TO YOU</p>
        <h2>Our Delivery Policy</h2>

        <div className="delivery-grid">
          <div className="delivery-card">
            <span>📍</span>
            <h3>Within 3 KM</h3>
            <p>Free delivery on orders of ₹100 or more.</p>
          </div>

          <div className="delivery-card">
            <span>🛵</span>
            <h3>Beyond 3 KM</h3>
            <p>Free delivery on orders of ₹300 or more.</p>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <p className="eyebrow">GET IN TOUCH</p>
        <h2>Visit or Contact Us</h2>
        <p>We would love to serve you!</p>

        <div className="contact-grid">
          <div className="contact-card">
            <span>📍</span>
            <h3>Our Location</h3>
            <p>
              Near Sharma Atta Chakki, Chaufula Chauraha, Kathgodam Bypass
              Road, Haldwani, Nainital, Uttarakhand, India.
            </p>
            <a href={mapLink} target="_blank" rel="noreferrer">
              Get Directions →
            </a>
          </div>

          <div className="contact-card">
            <span>📞</span>
            <h3>Call Us</h3>
            <p>7668349805</p>
            <a href="tel:7668349805">Call Now →</a>
          </div>

          <div className="contact-card">
            <span>💬</span>
            <h3>WhatsApp</h3>
            <p>Order your favourite food directly.</p>
            <a
              href={whatsapp('Hello! I want to know more about your restaurant.')}
              target="_blank"
              rel="noreferrer"
            >
              Chat With Us →
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <h2>SONI'S RESTAURANT</h2>
        <p>Taste The Tradition, Love Every Bite!</p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#offers">Offers</a>
          <a href="#contact">Contact</a>
        </div>

        <p className="copyright">
          © {new Date().getFullYear()} Soni's Restaurant. All Rights Reserved.
        </p>
      </footer>
    </>
  )
}

export default App
