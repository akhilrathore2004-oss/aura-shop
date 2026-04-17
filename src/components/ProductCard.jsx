import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleAddToCart = () => {
    if (!user) {
      alert("Please log in to add items to your cart.");
      navigate('/login');
      return;
    }
    addToCart(product);
  };

  return (
    <div className="product-card glass-panel">
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-title">{product.name}</h3>
        <p className="product-desc">{product.description}</p>
        <div className="flex items-center justify-between" style={{ marginTop: 'auto' }}>
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button 
            className="btn btn-primary" 
            onClick={handleAddToCart}
            style={{ padding: '0.5rem 1rem' }}
          >
            <ShoppingCart size={18} /> Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
