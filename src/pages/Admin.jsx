
// src/pages/Admin.jsx
import { useState, useEffect } from 'react';
import { productsAPI } from '../services/api';

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({ name: '', price: '', category: 'men', image: '' });
  const [loading, setLoading] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    if (user?.role !== 'admin') window.location.href = '/';
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await productsAPI.getAll();
      setProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await productsAPI.create({
        name: formData.name,
        price: parseFloat(formData.price),
        category: formData.category,
        image: formData.image || 'https://via.placeholder.com/300x250/D4A017/FFFFFF?text=Product'
      });
      alert('✅ Product created!');
      setFormData({ name: '', price: '', category: 'men', image: '' });
      loadProducts();
    } catch (error) {
      alert('❌ Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    if (confirm('Delete this product?')) {
      try {
        await productsAPI.delete(id);
        loadProducts();
        alert('✅ Product deleted!');
      } catch (error) {
        alert('❌ Delete error');
      }
    }
  };

  if (user?.role !== 'admin') return <div>Admin access only</div>;

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      <h1 style={{ textAlign: 'center', color: '#D4A017', marginBottom: '3rem' }}>⚙️ Admin Panel</h1>
      
      {/* CREATE FORM */}
      <form onSubmit={handleSubmit} style={{
        background: 'white', padding: '2rem', borderRadius: '20px', marginBottom: '3rem', boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <input placeholder="Product Name" value={formData.name} 
                 onChange={e => setFormData({...formData, name: e.target.value})} 
                 style={{ padding: '1rem', border: '2px solid #eee', borderRadius: '10px' }} required />
          <input type="number" placeholder="Price" value={formData.price} 
                 onChange={e => setFormData({...formData, price: e.target.value})} 
                 style={{ padding: '1rem', border: '2px solid #eee', borderRadius: '10px' }} required />
        </div>
        <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} 
                style={{ width: '100%', padding: '1rem', margin: '1rem 0', border: '2px solid #eee', borderRadius: '10px' }}>
          <option value="men">Men</option>
          <option value="women">Women</option>
          <option value="kids">Kids</option>
        </select>
        <input placeholder="Image URL (optional)" value={formData.image} 
               onChange={e => setFormData({...formData, image: e.target.value})} 
               style={{ width: '100%', padding: '1rem', marginBottom: '1rem', border: '2px solid #eee', borderRadius: '10px' }} />
        <button type="submit" disabled={loading} style={{
          width: '100%', padding: '1rem', background: '#D4A017', color: 'white', border: 'none', borderRadius: '10px',
          fontSize: '1.1rem', fontWeight: 'bold'
        }}>
          ➕ Create Product
        </button>
      </form>

      {/* PRODUCTS LIST */}
      <div style={{ display: 'grid', gap: '1.5rem' }}>
        {products.map(p => (
          <div key={p.id} style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '1.5rem', background: 'white', borderRadius: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.08)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <img src={p.image} alt={p.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '10px' }} />
              <div>
                <h3 style={{ margin: '0', fontSize: '1.3rem' }}>{p.name}</h3>
                <p style={{ margin: '0.25rem 0', color: '#666' }}>${p.price} - {p.category}</p>
              </div>
            </div>
            <button onClick={() => deleteProduct(p.id)} style={{
              background: '#dc3545', color: 'white', border: 'none', padding: '0.75rem 1.5rem',
              borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold'
            }}>
              🗑️ Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
