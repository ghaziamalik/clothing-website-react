

// src/pages/Login.jsx
import { useState } from 'react';
import { authAPI } from '../services/api';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await authAPI.login(formData);
      localStorage.setItem('user', JSON.stringify(user));
      
      // Test accounts:
      // admin@admin.com / admin123 (role: admin)
      // user@user.com / user123 (role: user)
      
      alert(`Welcome ${user.role === 'admin' ? 'Admin' : 'User'} 👋`);
      navigate(user.role === 'admin' ? '/admin' : '/');
    } catch (error) {
      alert('Login failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '2rem' 
    }}>
      <div style={{ 
        maxWidth: '450px', 
        width: '100%', 
        background: 'white', 
        padding: '3rem', 
        borderRadius: '25px', 
        boxShadow: '0 25px 50px rgba(0,0,0,0.15)',
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h1 style={{ 
            fontSize: '2.8rem', 
            background: 'linear-gradient(135deg, #D4A017, #B8860B)', 
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent',
            margin: '0 0 1rem 0'
          }}>👤 Login</h1>
          <p style={{ color: '#666', margin: 0 }}>
            Welcome back to FashionHub
          </p>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.5rem' }}>
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              style={{ 
                width: '100%', 
                padding: '1.2rem 1.5rem', 
                border: '2px solid #e1e5e9', 
                borderRadius: '15px', 
                fontSize: '1rem',
                transition: 'all 0.3s ease',
                background: '#f8f9fa'
              }}
              onFocus={(e) => e.target.style.borderColor = '#D4A017'}
              onBlur={(e) => e.target.style.borderColor = '#e1e5e9'}
              required
            />
          </div>
          
          <div style={{ marginBottom: '2rem' }}>
            <input
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              style={{ 
                width: '100%', 
                padding: '1.2rem 1.5rem', 
                border: '2px solid #e1e5e9', 
                borderRadius: '15px', 
                fontSize: '1rem',
                transition: 'all 0.3s ease',
                background: '#f8f9fa'
              }}
              onFocus={(e) => e.target.style.borderColor = '#D4A017'}
              onBlur={(e) => e.target.style.borderColor = '#e1e5e9'}
              required
            />
          </div>

          <div style={{ marginBottom: '1.5rem', textAlign: 'center', fontSize: '0.9rem', color: '#666' }}>
            <strong>Test Accounts:</strong><br/>
            admin@admin.com / admin123<br/>
            user@user.com / user123
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '1.3rem',
              background: 'linear-gradient(135deg, #D4A017, #B8860B)',
              color: 'white',
              border: 'none',
              borderRadius: '15px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 10px 25px rgba(212,160,23,0.3)'
            }}
            onMouseEnter={(e) => !loading && (e.target.style.transform = 'translateY(-2px)')}
            onMouseLeave={(e) => !loading && (e.target.style.transform = 'translateY(0)')}
          >
            {loading ? '🔄 Logging in...' : '🚀 Login'}
          </button>
        </form>
        
        <div style={{ textAlign: 'center', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid #eee' }}>
          <p style={{ margin: 0, color: '#666' }}>
            Don't have an account? 
            <Link to="/register" style={{ 
              color: '#D4A017', 
              textDecoration: 'none', 
              fontWeight: 'bold',
              marginLeft: '0.5rem'
            }}>
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

