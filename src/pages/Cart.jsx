
// src/pages/Cart.jsx - ULTIMATE INFINITE LOOP FIX
import { useState, useEffect } from 'react';
import { cartAPI } from '../services/api';
import { Link } from 'react-router-dom';

export default function Cart() {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState(false); // ✅ NEW: Prevent multiple loads
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    // ✅ LOAD ONLY ONCE - when NOT loaded AND user exists
    if (loaded || !user?.id) return;
    
    const loadCartOnce = async () => {
      try {
        console.log('🔄 SINGLE cart load for:', user.id);
        setLoading(true);
        const cartData = await cartAPI.get(user.id);
        setCart(cartData);
      } catch (error) {
        console.error('Cart error:', error);
        setCart({ items: [], total: 0 });
      } finally {
        setLoading(false);
        setLoaded(true); // ✅ MARK AS LOADED FOREVER
      }
    };

    loadCartOnce();
  }, []); // ✅ EMPTY DEPENDENCY = RUNS ONLY ONCE!

  const updateQuantity = async (productId, delta) => {
    if (!user?.id) return;
    const currentItem = cart.items.find(item => item.product_id === productId);
    if (currentItem) {
      const newQuantity = Math.max(1, currentItem.quantity + delta);
      try {
        await cartAPI.updateQuantity(user.id, productId, newQuantity);
        // ✅ MANUAL REFRESH AFTER UPDATE (no useEffect)
        const updatedCart = await cartAPI.get(user.id);
        setCart(updatedCart);
      } catch (error) {
        console.error('Update error:', error);
      }
    }
  };

  const removeItem = async (productId) => {
    if (confirm('Remove this item?') && user?.id) {
      try {
        await cartAPI.remove(user.id, productId);
        const updatedCart = await cartAPI.get(user.id);
        setCart(updatedCart);
      } catch (error) {
        console.error('Remove error:', error);
      }
    }
  };

  const confirmOrder = async () => {
    if (!user) {
      alert('Please login first!');
      window.location.href = '/login';
      return;
    }
    try {
      await cartAPI.clear(user.id);
      const total = cart.items.reduce((sum, item) => sum + (item.product?.price * item.quantity || 0), 0);
      alert(`✅ ORDER CONFIRMED!\n\n👤 ${user.email}\n🛒 ${cart.items.length} items\n💰 $${total.toFixed(2)}`);
      window.location.href = '/';
    } catch (error) {
      alert('Order failed!');
    }
  };

  const total = cart.items.reduce((sum, item) => sum + (item.product?.price * item.quantity || 0), 0);

  if (loading) {
    return <div style={{ padding: '100px', textAlign: 'center', fontSize: '2rem', color: '#D4A017' }}>Loading cart...</div>;
  }

  if (cart.items.length === 0) {
    return (
      <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <div style={{ fontSize: '4rem', marginBottom: '2rem' }}>🛒</div>
        <h2 style={{ color: '#666' }}>Your cart is empty</h2>
        <Link to="/" style={{
          display: 'inline-block', padding: '1rem 2rem', 
          background: 'linear-gradient(135deg, #D4A017, #B8860B)',
          color: 'white', textDecoration: 'none', 
          borderRadius: '15px', fontWeight: 'bold', fontSize: '1.1rem'
        }}>
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ 
          fontSize: '3rem', 
          background: 'linear-gradient(135deg, #D4A017, #B8860B)', 
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
        }}>🛒 Shopping Cart</h1>
        <p style={{ color: '#666' }}>{cart.items.length} items</p>
      </div>
      
      <div style={{ 
        background: 'white', borderRadius: '25px', padding: '2.5rem', 
        boxShadow: '0 25px 50px rgba(0,0,0,0.1)'
      }}>
        {cart.items.map(item => (
          <div key={item.product_id} style={{
            display: 'flex', alignItems: 'center', gap: '1.5rem', 
            padding: '1.5rem 0', borderBottom: '1px solid #eee'
          }}>
            <img src={item.product?.image || 'https://via.placeholder.com/90'} 
                 alt={item.product?.name} 
                 style={{ width: '90px', height: '90px', objectFit: 'cover', borderRadius: '15px' }} />
            
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.3rem' }}>{item.product?.name}</h3>
              <p style={{ margin: 0, color: '#D4A017', fontWeight: 'bold' }}>Rs {item.product?.price}</p>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: '#f8f9fa', borderRadius: '12px' }}>
              <button onClick={() => updateQuantity(item.product_id, -1)} style={{ width: '45px', height: '45px', border: 'none', background: 'white', borderRadius: '50%', cursor: 'pointer' }}>-</button>
              <span style={{ fontWeight: 'bold', fontSize: '1.3rem', minWidth: '40px', textAlign: 'center' }}>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.product_id, 1)} style={{ width: '45px', height: '45px', border: 'none', background: 'white', borderRadius: '50%', cursor: 'pointer' }}>+</button>
            </div>
            
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#D4A017', minWidth: '120px', textAlign: 'right' }}>
              Rs {((item.product?.price || 0) * item.quantity).toFixed(2)}
            </div>
            
            <button onClick={() => removeItem(item.product_id)} style={{ 
              background: '#dc3545', color: 'white', border: 'none', 
              padding: '0.75rem 1.5rem', borderRadius: '12px', cursor: 'pointer' }}>
              🗑️ Remove
            </button>
          </div>
        ))}
        
        <div style={{ marginTop: '3rem', paddingTop: '2.5rem', borderTop: '4px solid #D4A017', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
            Total: <span style={{ color: '#D4A017' }}>Rs{total.toFixed(2)}</span>
          </div>
          <button onClick={confirmOrder} style={{
            padding: '1.5rem 3rem', background: 'linear-gradient(135deg, #D4A017, #B8860B)',
            color: 'white', border: 'none', borderRadius: '20px', fontSize: '1.4rem',
            fontWeight: 'bold', cursor: 'pointer'
          }}>
            ✅ CONFIRM ORDER (Rs{total.toFixed(2)})
          </button>
        </div>
      </div>

      {user && (
        <div style={{ textAlign: 'center', padding: '2rem', background: '#f8f9fa', borderRadius: '20px' }}>
          <p style={{ margin: 0, color: '#666' }}>
            👋 Logged in as: <strong>{user.email}</strong> {user.role === 'admin' && '(Admin)'}
          </p>
        </div>
      )}
    </div>
  );
}
