import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import { CartContext } from '../context/CartContext';

function Checkout() {
  const { cartTotal, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', address: '', card: '', expiry: '', cvv: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
    clearCart();
    // Simulate API call and redirect
    setTimeout(() => {
      navigate('/');
    }, 4000);
  };

  if (isSuccess) {
    return (
      <div className="container animate-fade-in" style={{ display: 'flex', justifyContent: 'center' }}>
        <div className="glass-panel success-message" style={{ maxWidth: '500px', width: '100%' }}>
          <CheckCircle className="success-icon" />
          <h2 style={{ marginBottom: '1rem', color: 'var(--accent-secondary)' }}>Payment Successful!</h2>
          <p>Thank you for your order. You will be redirected to the home page shortly.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in">
      <button 
        onClick={() => navigate('/cart')} 
        className="btn btn-secondary" 
        style={{ marginBottom: '2rem', padding: '0.5rem 1rem' }}
      >
        <ArrowLeft size={18} /> Back to Cart
      </button>

      <div className="checkout-layout">
        <form onSubmit={handleSubmit} className="glass-panel checkout-form">
          <div className="checkout-section">
            <h3>Shipping Details</h3>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input required type="text" name="name" className="form-input" onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input required type="email" name="email" className="form-input" onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Shipping Address</label>
              <input required type="text" name="address" className="form-input" onChange={handleChange} />
            </div>
          </div>

          <div className="checkout-section">
            <h3>Payment Information</h3>
            <div className="form-group">
              <label className="form-label">Card Number</label>
              <input required type="text" name="card" placeholder="0000 0000 0000 0000" className="form-input" onChange={handleChange} />
            </div>
            <div className="checkout-grid">
              <div className="form-group">
                <label className="form-label">Expiry (MM/YY)</label>
                <input required type="text" name="expiry" placeholder="MM/YY" className="form-input" onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label">CVV</label>
                <input required type="password" name="cvv" placeholder="123" className="form-input" onChange={handleChange} />
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Pay ${(cartTotal * 1.08).toFixed(2)}
          </button>
        </form>

        <div className="checkout-info" style={{ alignSelf: 'start', position: 'sticky', top: '100px' }}>
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Secure Checkout</h3>
            <p style={{ fontSize: '0.875rem', marginBottom: '2rem' }}>
              Your transaction is secured with 256-bit encryption. We do not store your credit card details.
            </p>
            <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: 'var(--radius-md)' }}>
              <p style={{ color: 'var(--accent-secondary)', fontWeight: 'bold' }}>✓ Guaranteed Delivery</p>
              <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>Get it by tomorrow if you order within 2 hours.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
