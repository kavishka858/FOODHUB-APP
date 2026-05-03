import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Payment.css';

function Payment({ cart, total }) {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    upiId: '',
    phoneNumber: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);

      // Redirect to success page after 2 seconds
      setTimeout(() => {
        navigate('/order-success');
      }, 2000);
    }, 2000);
  };

  const getTotal = () => {
    const subtotal = total;
    const deliveryFee = 2.99;
    const tax = subtotal * 0.1;
    const grandTotal = (parseFloat(subtotal) + deliveryFee + tax).toFixed(2);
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
        {/* Left Column - Payment Form */}
        <div className="payment-form-container">
          <div className="payment-methods">
            <h3>Select Payment Method</h3>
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
                <div className="upi-apps">
                  <p>Scan with any UPI app:</p>
                  <div className="qr-placeholder">
                    📱 QR Code
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'cod' && (
              <div className="form-section">
                <h3>Cash on Delivery</h3>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    placeholder="Enter your phone number"
                    required
                    onChange={handleInputChange}
                  />
                </div>
                <div className="cod-info">
                  <p>✅ Pay cash when your order arrives</p>
                  <p>📍 Keep exact change ready</p>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="pay-now-btn"
              disabled={isProcessing}
            >
              {isProcessing ? 'Processing...' : `Pay $${grandTotal}`}
            </button>
          </form>
        </div>

        {/* Right Column - Order Summary */}
        <div className="order-summary">
          <h3>Order Summary</h3>
          <div className="order-items">
            {cart.map((item, index) => (
              <div key={index} className="summary-item">
                <span>{item.image} {item.name}</span>
                <span>Rs{item.price.toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="price-breakdown">
            <div className="breakdown-row">
              <span>Subtotal</span>
              <span>Rs{subtotal.toFixed(2)}</span>
            </div>
            <div className="breakdown-row">
              <span>Delivery Fee</span>
              <span>Rs{deliveryFee.toFixed(2)}</span>
            </div>
            <div className="breakdown-row">
              <span>Tax (10%)</span>
              <span>Rs{tax.toFixed(2)}</span>
            </div>
            <div className="breakdown-row total">
              <span>Total</span>
              <span>Rs{grandTotal}</span>
            </div>
          </div>

          <div className="delivery-info">
            <h4>Delivery Address</h4>
            <p>📍 Home Address</p>
            <p>123 Main Street, welimada</p>
            <p>badulla,   90200 </p>
            <button className="change-address">Change Address</button>
          </div>

          <div className="secure-payment">
            <p>🔒 Secure Payment</p>
            <p>Your payment is encrypted and secure</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;