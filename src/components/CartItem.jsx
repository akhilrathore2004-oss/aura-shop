import { useContext } from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartContext } from '../context/CartContext';

function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useContext(CartContext);

  return (
    <div className="cart-item glass-panel">
      <img src={item.image} alt={item.name} className="cart-item-img" />
      <div className="cart-item-info">
        <h4 className="product-title" style={{ fontSize: '1.1rem' }}>{item.name}</h4>
        <p className="product-price" style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>
          ${item.price.toFixed(2)}
        </p>
      </div>
      <div className="cart-item-controls">
        <button 
          className="qty-btn"
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
        >
          <Minus size={16} />
        </button>
        <span style={{ width: '20px', textAlign: 'center', fontWeight: 'bold' }}>
          {item.quantity}
        </span>
        <button 
          className="qty-btn"
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
        >
          <Plus size={16} />
        </button>
      </div>
      <button 
        className="remove-btn"
        onClick={() => removeFromCart(item.id)}
        title="Remove Item"
      >
        <Trash2 size={20} />
      </button>
    </div>
  );
}

export default CartItem;
