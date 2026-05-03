import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';

// Menu Items Data
const menuItems = [
  // Pizzas 🍕
  { id: 1, name: 'Margherita Pizza', price: 1299, image: '🍕', category: 'pizza' },
  { id: 2, name: 'Pepperoni Pizza', price: 1499, image: '🍕', category: 'pizza' },
  { id: 3, name: 'BBQ Chicken Pizza', price: 1599, image: '🍕', category: 'pizza' },
  { id: 4, name: 'Vegetarian Pizza', price: 1399, image: '🍕', category: 'pizza' },
  
  // Burgers 🍔
  { id: 5, name: 'Chicken Burger', price: 899, image: '🍔', category: 'burger' },
  { id: 6, name: 'Beef Burger', price: 999, image: '🍔', category: 'burger' },
  { id: 7, name: 'Double Cheese Burger', price: 1199, image: '🍔', category: 'burger' },
  { id: 8, name: 'Veggie Burger', price: 799, image: '🍔', category: 'burger' },
  
  // Sushi 🍣
  { id: 9, name: 'California Roll', price: 1250, image: '🍣', category: 'sushi' },
  { id: 10, name: 'Dragon Roll', price: 1699, image: '🍣', category: 'sushi' },
  { id: 11, name: 'Spicy Tuna Roll', price: 1450, image: '🍣', category: 'sushi' },
  
  // Pasta 🍝
  { id: 12, name: 'Pasta Alfredo', price: 1199, image: '🍝', category: 'pasta' },
  { id: 13, name: 'Spaghetti Bolognese', price: 1299, image: '🍝', category: 'pasta' },
  { id: 14, name: 'Lasagna', price: 1399, image: '🍝', category: 'pasta' },
  
  // Asian Cuisine 🥢
  { id: 15, name: 'Pad Thai', price: 1199, image: '🍜', category: 'asian' },
  { id: 16, name: 'Ramen', price: 1399, image: '🍜', category: 'asian' },
  { id: 17, name: 'Fried Rice', price: 999, image: '🍚', category: 'asian' },
  
  // Mexican 🌮
  { id: 18, name: 'Chicken Tacos', price: 1099, image: '🌮', category: 'mexican' },
  { id: 19, name: 'Beef Burrito', price: 1299, image: '🌯', category: 'mexican' },
  { id: 20, name: 'Quesadilla', price: 899, image: '🫔', category: 'mexican' },
  
  // Desserts 🍰
  { id: 21, name: 'Chocolate Cake', price: 599, image: '🍰', category: 'dessert' },
  { id: 22, name: 'Ice Cream', price: 399, image: '🍦', category: 'dessert' },
  { id: 23, name: 'Cheesecake', price: 699, image: '🍰', category: 'dessert' },
  
  // Beverages 🥤
  { id: 24, name: 'Coca Cola', price: 199, image: '🥤', category: 'drink' },
  { id: 25, name: 'Orange Juice', price: 299, image: '🧃', category: 'drink' },
  { id: 26, name: 'Milkshake', price: 499, image: '🥛', category: 'drink' }
];

// Main Home Component
function Home({ cart, setCart, total }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const navigate = useNavigate();

  const categories = ['all', 'pizza', 'burger', 'sushi', 'pasta', 'asian', 'mexican', 'dessert', 'drink'];
  
  const filteredItems = selectedCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🍔 FoodHub 🍕</h1>
        <p>Delicious food delivered to your door</p>
      </header>

      <div className="main-container">
        <div className="menu-section">
          <h2>Our Menu 📋 ({filteredItems.length} items)</h2>
          
          <div className="categories">
            {categories.map(cat => (
              <button
                key={cat}
                className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat === 'all' ? 'All' : cat}
              </button>
            ))}
          </div>
          
          <div className="menu-grid">
            {filteredItems.map(item => (
              <div key={item.id} className="menu-card">
                <div className="menu-emoji">{item.image}</div>
                <h3>{item.name}</h3>
                <p className="price">Rs {item.price.toFixed(2)}</p>
                <button 
                  className="add-btn"
                  onClick={() => addToCart(item)}
                >
                  Add to Cart 🛒
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="cart-section">
          <h2>Shopping Cart 🛒 ({cart.length})</h2>
          {cart.length === 0 ? (
            <p className="empty-cart">Your cart is empty. Add some items!</p>
          ) : (
            <>
              <div className="cart-items">
                {cart.map((item, index) => (
                  <div key={index} className="cart-item">
                    <span className="cart-emoji">{item.image}</span>
                    <span className="cart-name">{item.name}</span>
                    <span className="cart-price">Rs {item.price.toFixed(2)}</span>
                    <button 
                      className="remove-btn"
                      onClick={() => removeFromCart(index)}
                    >
                      ❌
                    </button>
                  </div>
                ))}
              </div>
              <div className="cart-total">
                <h3>Total: Rs {total}</h3>
                <button 
                  className="checkout-btn"
                  onClick={() => navigate('/payment')}
                >
                  Proceed to Payment 💳
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// Payment Component
function Payment({ cart, total, setCart }) {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    upiId: '',
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    const { grandTotal } = getTotal();
    const orderItems = cart.map(item => `${item.image} ${item.name} - Rs ${item.price.toFixed(2)}`).join('\n');
    const subject = encodeURIComponent(`FoodHub Order Confirmation - #FOOD${Math.floor(Math.random() * 10000)}`);
    
    const deliveryDetails = `\n\n--- Delivery Information ---\nName: ${formData.fullName}\nEmail: ${formData.email}\nPhone: ${formData.phoneNumber}\nAddress: ${formData.address}, ${formData.city}, ${formData.zipCode}`;
    
    const bodyText = `Order Details:\n\n${orderItems}\n\nTotal Amount: Rs ${grandTotal}\nPayment Method: ${paymentMethod.toUpperCase()}${deliveryDetails}\n\nThank you for your order!`;
    
    const mailtoUrl = `mailto:dilshankavishka270@gmail.com?subject=${subject}&body=${encodeURIComponent(bodyText)}`;

    setTimeout(() => {
      // Open email client
      window.location.href = mailtoUrl;
      
      setIsProcessing(false);
      setPaymentSuccess(true);
      setCart([]); // Clear cart after successful payment
      
      setTimeout(() => {
        navigate('/order-success');
      }, 2000);
    }, 2000);
  };

  const getTotal = () => {
    const subtotal = parseFloat(total);
    const deliveryFee = 450;
    const tax = subtotal * 0.1;
    const grandTotal = (subtotal + deliveryFee + tax).toFixed(2);
    return { subtotal, deliveryFee, tax, grandTotal };
  };

  const { subtotal, deliveryFee, tax, grandTotal } = getTotal();

  if (paymentSuccess) {
    return (
      <div className="payment-success">
        <div className="success-animation">
          <div className="checkmark">✓</div>
        </div>
        <h2>Payment Successful! 🎉</h2>
        <p>Your order has been placed successfully</p>
        <p className="order-id">Order ID: #FOOD{Math.floor(Math.random() * 10000)}</p>
        <button onClick={() => navigate('/')} className="continue-btn">
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="payment-container">
      <div className="payment-header">
        <button onClick={() => navigate(-1)} className="back-btn">
          ← Back to Cart
        </button>
        <h1>Payment Details</h1>
      </div>

      <div className="payment-content">
        <div className="payment-form-container">
          <div className="form-section">
            <h3>Step 1: Delivery Information 📍</h3>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                required
                value={formData.fullName}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phoneNumber"
                  placeholder="07XXXXXXXX"
                  required
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Delivery Address</label>
              <input
                type="text"
                name="address"
                placeholder="Street address, Apartment, etc."
                required
                value={formData.address}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>City</label>
                <input
                  type="text"
                  name="city"
                  placeholder="Colombo"
                  required
                  value={formData.city}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Zip Code</label>
                <input
                  type="text"
                  name="zipCode"
                  placeholder="10100"
                  required
                  value={formData.zipCode}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          </div>

          <div className="payment-methods">
            <h3>Step 2: Select Payment Method 💳</h3>
            <div className="method-options">
              <label className={`method-option ${paymentMethod === 'card' ? 'active' : ''}`}>
                <input
                  type="radio"
                  value="card"
                  checked={paymentMethod === 'card'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span className="method-icon">💳</span>
                <span>Credit/Debit Card</span>
              </label>

              <label className={`method-option ${paymentMethod === 'upi' ? 'active' : ''}`}>
                <input
                  type="radio"
                  value="upi"
                  checked={paymentMethod === 'upi'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span className="method-icon">📱</span>
                <span>UPI / Google Pay</span>
              </label>

              <label className={`method-option ${paymentMethod === 'cod' ? 'active' : ''}`}>
                <input
                  type="radio"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span className="method-icon">💵</span>
                <span>Cash on Delivery</span>
              </label>
            </div>
          </div>

          <form onSubmit={handlePayment} className="payment-form">
            {paymentMethod === 'card' && (
              <div className="form-section">
                <h3>Card Details</h3>
                <div className="form-group">
                  <label>Card Number</label>
                  <input
                    type="text"
                    name="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    maxLength="19"
                    required
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label>Cardholder Name</label>
                  <input
                    type="text"
                    name="cardName"
                    placeholder="John Doe"
                    required
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input
                      type="text"
                      name="expiryDate"
                      placeholder="MM/YY"
                      maxLength="5"
                      required
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="form-group">
                    <label>CVV</label>
                    <input
                      type="password"
                      name="cvv"
                      placeholder="123"
                      maxLength="3"
                      required
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'upi' && (
              <div className="form-section">
                <h3>UPI Details</h3>
                <div className="form-group">
                  <label>UPI ID</label>
                  <input
                    type="text"
                    name="upiId"
                    placeholder="username@okhdfcbank"
                    required
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            )}

            {paymentMethod === 'cod' && (
              <div className="form-section">
                <h3>Cash on Delivery</h3>
                <p style={{ color: '#666', marginBottom: '15px' }}>
                  No payment needed now. You will pay <strong>Rs {grandTotal}</strong> in cash when your order is delivered to your address.
                </p>
                <div className="info-box" style={{ background: '#f8f9fa', padding: '15px', borderRadius: '10px', borderLeft: '4px solid #28a745' }}>
                  <p>📍 <strong>Delivery to:</strong> {formData.address || 'Your address'}</p>
                  <p>📞 <strong>Contact:</strong> {formData.phoneNumber || 'Your phone'}</p>
                </div>
              </div>
            )}

            <button 
              type="submit" 
              className="pay-now-btn"
              disabled={isProcessing}
            >
              {isProcessing ? 'Processing...' : `Pay Rs ${grandTotal}`}
            </button>
          </form>
        </div>

        <div className="order-summary">
          <h3>Order Summary</h3>
          <div className="order-items">
            {cart.map((item, index) => (
              <div key={index} className="summary-item">
                <span>{item.image} {item.name}</span>
                <span>Rs {item.price.toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="price-breakdown">
            <div className="breakdown-row">
              <span>Subtotal</span>
              <span>Rs {subtotal.toFixed(2)}</span>
            </div>
            <div className="breakdown-row">
              <span>Delivery Fee</span>
              <span>Rs {deliveryFee.toFixed(2)}</span>
            </div>
            <div className="breakdown-row">
              <span>Tax (10%)</span>
              <span>Rs {tax.toFixed(2)}</span>
            </div>
            <div className="breakdown-row total">
              <span>Total</span>
              <span>Rs {grandTotal}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Order Success Component
function OrderSuccess() {
  const navigate = useNavigate();
  
  return (
    <div className="payment-success">
      <div className="success-animation">
        <div className="checkmark">✓</div>
      </div>
      <h2>Order Confirmed! 🎉</h2>
      <p>Your food is on its way!</p>
      <p className="order-id">Estimated delivery: 30-40 minutes</p>
      <button onClick={() => navigate('/')} className="continue-btn">
        Order More Food
      </button>
    </div>
  );
}

// Main App Component
function App() {
  const [cart, setCart] = useState([]);
  const total = cart.reduce((sum, item) => sum + item.price, 0).toFixed(2);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home cart={cart} setCart={setCart} total={total} />} />
        <Route path="/payment" element={<Payment cart={cart} total={total} setCart={setCart} />} />
        <Route path="/order-success" element={<OrderSuccess />} />
      </Routes>
    </Router>
  );
}

export default App;