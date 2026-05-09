
// src/pages/Women.jsx - FIXED MONGODB VERSION
import { useState, useEffect } from 'react';
import { productsAPI, cartAPI } from '../services/api';  // ✅ IMPORT cartAPI
import { Link } from 'react-router-dom';

export default function Women() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await productsAPI.getAll('women');  // ✅ WOMEN CATEGORY
      setProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Women products error:', error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  // ✅ FIXED: SAME MongoDB addToCart as Home/Kids
  const addToCart = async (product) => {
    if (!user?.id) {
      alert('Please login first!');
      window.location.href = '/login';
      return;
    }
    
    try {
      const productId = product._id || product.id || product.product_id;  // ✅ UNIVERSAL ID
      if (!productId) {
        alert('Product ID missing!');
        return;
      }
      
      await cartAPI.add(user.id, [{ product_id: productId, quantity: 1 }]);
      alert(`${product.name} added to cart! 🛒`);
    } catch (error) {
      alert('Failed to add: ' + error.message);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '100px', textAlign: 'center' }}>
        <div style={{ fontSize: '2rem' }}>Loading women products...</div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3rem', background: 'linear-gradient(135deg, #D4A017, #B8860B)', 
                     WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Women's Collection
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#666', marginTop: '1rem' }}>
          Elegant fashion for every woman
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
        {products.map(product => (
          <div key={product._id || product.id} style={{  // ✅ FIXED key
            background: 'white', borderRadius: '20px', overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(0,0,0,0.1)', transition: 'transform 0.3s ease'
          }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
             onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            
            <img src={product.image || 'https://nishatboutique.com/cdn/shop/files/KB24-32-_1.jpg?v=1715593014&width=5000'} 
                 alt={product.name} 
                 style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
            
            <div style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>{product.name}</h3>
              <div style={{ fontSize: '2rem', color: '#D4A017', fontWeight: 'bold', marginBottom: '1rem' }}>
                Rs {product.price}
              </div>
              <div style={{ color: '#666', marginBottom: '1rem' }}>Category: {product.category}</div>
              
              <button onClick={() => addToCart(product)} style={{
                width: '100%', padding: '1rem', 
                background: 'linear-gradient(135deg, #D4A017, #B8860B)',
                color: 'white', border: 'none', borderRadius: '12px',
                fontSize: '1.1rem', fontWeight: 'bold', cursor: 'pointer'
              }}>
                🛒 Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {products.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem' }}>
          <h2>No women products available</h2>
          {user?.role === 'admin' && (
            <Link to="/admin" style={{
              display: 'inline-block', padding: '1rem 2rem',
              background: '#D4A017', color: 'white', textDecoration: 'none',
              borderRadius: '12px', fontWeight: 'bold', marginTop: '1rem'
            }}>
              ➕ Add Women Products (Admin)
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
