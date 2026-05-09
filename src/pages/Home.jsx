
// src/pages/Home.jsx - FIXED DIRECT IMPLEMENTATION
import { useState, useEffect } from 'react';
import { productsAPI, cartAPI } from '../services/api';
import { Link } from 'react-router-dom';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await productsAPI.getAll();
      setProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Products error:', error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  // ✅ FIXED: Universal ID detection for ALL sections
  const addToCart = async (product) => {
    if (!user?.id) {
      alert('Please login first!');
      window.location.href = '/login';
      return;
    }
    
    try {
      // ✅ WORKS FOR Home, Kids, Men, Women - ALL sections!
      const productId = product._id || product.id || product.product_id;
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
    return <div style={{ padding: '100px', textAlign: 'center', fontSize: '2rem', color: '#D4A017' }}>Loading products...</div>;
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ 
          fontSize: '3rem', 
          background: 'linear-gradient(135deg, #D4A017, #B8860B)', 
          WebkitBackgroundClip: 'text', 
          WebkitTextFillColor: 'transparent' 
        }}>
          Welcome to FashionHub
        </h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
        {products.map(product => (
          <div key={product._id || product.id} style={{
            background: 'white', borderRadius: '20px', overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(0,0,0,0.1)', transition: 'transform 0.3s ease'
          }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
             onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            
            <img src={product.image || 'https://via.placeholder.com/320x250?text=No+Image'} 
                 alt={product.name} 
                 style={{ width: '100%', height: '250px', objectFit: 'cover' }} />
            
            <div style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>{product.name}</h3>
              <div style={{ fontSize: '2rem', color: '#D4A017', fontWeight: 'bold', marginBottom: '1rem' }}>
                Rs{product.price}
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
    </div>
  );
}
