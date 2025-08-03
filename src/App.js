import React, { useState } from 'react';
import './App.css';

const products = [
  {
    id: 1,
    title: "iPhone 15 Pro (128GB) - Natural Titanium",
    price: 134900,
    originalPrice: 139900,
    discount: "4% off",
    rating: 4.5,
    image: "https://via.placeholder.com/250x200/f8f8f8/333?text=iPhone+15+Pro",
    category: "electronics"
  },
  {
    id: 2,
    title: "Samsung Galaxy S24 Ultra (256GB)",
    price: 124999,
    originalPrice: 129999,
    discount: "4% off",
    rating: 4.6,
    image: "https://via.placeholder.com/250x200/f8f8f8/333?text=Galaxy+S24",
    category: "electronics"
  },
  {
    id: 3,
    title: "Nike Air Max 270 Running Shoes",
    price: 12995,
    originalPrice: 15995,
    discount: "19% off",
    rating: 4.3,
    image: "https://via.placeholder.com/250x200/f8f8f8/333?text=Nike+Shoes",
    category: "fashion"
  },
  {
    id: 4,
    title: "Sony WH-1000XM5 Wireless Headphones",
    price: 29990,
    originalPrice: 34990,
    discount: "14% off",
    rating: 4.7,
    image: "https://via.placeholder.com/250x200/f8f8f8/333?text=Sony+Headphones",
    category: "electronics"
  },
  {
    id: 5,
    title: "Levi's Men's 511 Slim Jeans",
    price: 2999,
    originalPrice: 4499,
    discount: "33% off",
    rating: 4.2,
    image: "https://via.placeholder.com/250x200/f8f8f8/333?text=Levi's+Jeans",
    category: "fashion"
  },
  {
    id: 6,
    title: "Instant Pot Duo 7-in-1 Electric Pressure Cooker",
    price: 8999,
    originalPrice: 12999,
    discount: "31% off",
    rating: 4.4,
    image: "https://via.placeholder.com/250x200/f8f8f8/333?text=Instant+Pot",
    category: "home"
  }
];

function App() {
  const [cart, setCart] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showCartModal, setShowCartModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showAccountSection, setShowAccountSection] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [searchQuery, setSearchQuery] = useState('');
  const [sectionTitle, setSectionTitle] = useState('Featured Products');

  const addToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === productId);
      if (existingItem) {
        return prevCart.map(item => 
          item.id === productId 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
    
    alert('Product added to cart!');
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, change) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.id === productId) {
          const newQuantity = item.quantity + change;
          return newQuantity <= 0 ? null : { ...item, quantity: newQuantity };
        }
        return item;
      }).filter(Boolean);
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');

    if (email && password) {
      setIsLoggedIn(true);
      setShowLoginModal(false);
      alert('Login successful!');
    } else {
      alert('Please fill in all fields');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowAccountSection(false);
    alert('Logged out successfully!');
  };

  const filterProducts = (category) => {
    const filtered = products.filter(product => product.category === category);
    setFilteredProducts(filtered);
    setSectionTitle(`${category.charAt(0).toUpperCase() + category.slice(1)} Products`);
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setFilteredProducts(products);
      setSectionTitle('Featured Products');
      return;
    }

    const filtered = products.filter(product => 
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    setFilteredProducts(filtered);
    setSectionTitle(`Search Results for "${searchQuery}"`);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="App">
      <header className="header">
        <div className="nav-container">
          <div className="logo">Flipkart</div>
          
          <div className="search-box">
            <input 
              type="text" 
              className="search-input" 
              placeholder="Search for products, brands and more"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button className="search-btn" onClick={handleSearch}>🔍</button>
          </div>
          
          <div className="nav-links">
            <span 
              className="nav-link" 
              onClick={() => isLoggedIn ? setShowAccountSection(!showAccountSection) : setShowLoginModal(true)}
            >
              {isLoggedIn ? 'My Account' : 'Login'}
            </span>
            <span className="nav-link">Become a Seller</span>
            <span className="nav-link">More</span>
            <span className="nav-link" onClick={() => setShowCartModal(true)}>
              Cart <span className="cart-count">{totalItems}</span>
            </span>
          </div>
        </div>
      </header>
      <section className="categories-bar">
        <div className="categories-container">
          <div className="categories">
            {[
              { category: 'electronics', icon: '📱', name: 'Electronics' },
              { category: 'fashion', icon: '👗', name: 'Fashion' },
              { category: 'home', icon: '🏠', name: 'Home & Kitchen' },
              { category: 'books', icon: '📚', name: 'Books' },
              { category: 'sports', icon: '⚽', name: 'Sports' },
              { category: 'beauty', icon: '💄', name: 'Beauty' }
            ].map(cat => (
              <div 
                key={cat.category}
                className="category" 
                onClick={() => filterProducts(cat.category)}
              >
                <div className="category-icon">{cat.icon}</div>
                <div className="category-name">{cat.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main className="main-content">
        <section className="hero-banner">
          <div className="banner-container">
            <div className="banner-slide">
              <img 
                src="https://via.placeholder.com/1200x300/2874f0/ffffff?text=Big+Billion+Days+Sale" 
                alt="Sale Banner"
              />
            </div>
          </div>
        </section>

        {showAccountSection && (
          <div className="account-section">
            <div className="container">
              <h2>My Account</h2>
              <div className="account-menu">
                <div className="menu-item">My Profile</div>
                <div className="menu-item">My Orders</div>
                <div className="menu-item">My Wishlist</div>
                <div className="menu-item">My Addresses</div>
                <div className="menu-item logout-btn" onClick={handleLogout}>Logout</div>
              </div>
            </div>
          </div>
        )}

        <section className="featured-section">
          <div className="container">
            <h2 className="section-title">{sectionTitle}</h2>
            <div className="products-grid">
              {filteredProducts.length > 0 ? (
                filteredProducts.map(product => (
                  <div key={product.id} className="product-card">
                    <img src={product.image} alt={product.title} className="product-image" />
                    <h3 className="product-title">{product.title}</h3>
                    <div className="product-rating">
                      <span className="rating-badge">{product.rating} ★</span>
                      <span>({Math.floor(Math.random() * 1000) + 100} reviews)</span>
                    </div>
                    <div className="product-price">
                      ₹{product.price.toLocaleString()}
                      <span className="product-original-price">₹{product.originalPrice.toLocaleString()}</span>
                      <span className="product-discount">{product.discount}</span>
                    </div>
                    <button className="add-to-cart" onClick={() => addToCart(product.id)}>
                      Add to Cart
                    </button>
                  </div>
                ))
              ) : (
                <p style={{textAlign: 'center', color: '#878787', fontSize: '18px', margin: '40px 0', gridColumn: '1/-1'}}>
                  No products found for your search.
                </p>
              )}
            </div>
          </div>
        </section>
      </main>

      {showCartModal && (
        <div className="modal" onClick={() => setShowCartModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>My Cart</h2>
              <span className="close" onClick={() => setShowCartModal(false)}>&times;</span>
            </div>
            <div className="modal-body">
              {cart.length === 0 ? (
                <p className="empty-cart">Your cart is empty</p>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.title} className="cart-item-image" />
                    <div className="cart-item-details">
                      <div className="cart-item-title">{item.title}</div>
                      <div className="cart-item-price">₹{item.price.toLocaleString()}</div>
                      <div className="quantity-controls">
                        <button className="quantity-btn" onClick={() => updateQuantity(item.id, -1)}>-</button>
                        <span className="quantity">{item.quantity}</span>
                        <button className="quantity-btn" onClick={() => updateQuantity(item.id, 1)}>+</button>
                        <button className="remove-item" onClick={() => removeFromCart(item.id)}>Remove</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="modal-footer">
                <div className="cart-total">
                  <strong>Total: ₹{totalPrice.toLocaleString()}</strong>
                </div>
                <button className="checkout-btn">Proceed to Checkout</button>
              </div>
            )}
          </div>
        </div>
      )}
      {showLoginModal && (
        <div className="modal" onClick={() => setShowLoginModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Login</h2>
              <span className="close" onClick={() => setShowLoginModal(false)}>&times;</span>
            </div>
            <div className="modal-body">
              <form onSubmit={handleLogin}>
                <div className="form-group">
                  <input type="email" name="email" placeholder="Enter Email/Mobile number" required />
                </div>
                <div className="form-group">
                  <input type="password" name="password" placeholder="Enter Password" required />
                </div>
                <button type="submit" className="login-btn">Login</button>
              </form>
              <div className="login-footer">
                <p>New to Flipkart? <a href="#" onClick={(e) => e.preventDefault()}>Create an account</a></p>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>ABOUT</h3>
              <ul>
                <li><a href="#">Contact Us</a></li>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Careers</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>HELP</h3>
              <ul>
                <li><a href="#">Payments</a></li>
                <li><a href="#">Shipping</a></li>
                <li><a href="#">FAQ</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>POLICY</h3>
              <ul>
                <li><a href="#">Return Policy</a></li>
                <li><a href="#">Terms of Use</a></li>
                <li><a href="#">Security</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>SOCIAL</h3>
              <ul>
                <li><a href="#">Facebook</a></li>
                <li><a href="#">Twitter</a></li>
                <li><a href="#">YouTube</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 Flipkart Clone by Shaurya. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;