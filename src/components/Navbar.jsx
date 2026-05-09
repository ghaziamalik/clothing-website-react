
// src/components/Navbar.jsx
import { Link } from 'react-router-dom';

export default function Navbar() {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const cartCount = JSON.parse(localStorage.getItem('cart') || '[]').length;

  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
    window.location.href = '/';
  };

  return (
    <nav style={{
      background: 'linear-gradient(135deg, #D4A017, #B8860B)',
      padding: '15px 0',
      boxShadow: '0 4px 20px rgba(212, 160, 23, 0.3)'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '24px', fontWeight: 'bold' }}>
          🛍️ FashionHub
        </Link>
        
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <Link to="/" style={navStyle}>Home</Link>
          <Link to="/men" style={navStyle}>Men</Link>
          <Link to="/women" style={navStyle}>Women</Link>
          <Link to="/kids" style={navStyle}>Kids</Link>
          
          {user ? (
            <>
              <Link to="/cart" style={navStyle}>
                🛒 Cart ({cartCount})
              </Link>
              {user.role === 'admin' && <Link to="/admin" style={navStyle}>⚙️ Admin</Link>}
              <span style={{ color: 'white', padding: '8px 16px', background: '#4A2C2A', borderRadius: '20px' }}>
                {user.role.toUpperCase()}
              </span>
              <button onClick={logout} style={{
                color: 'white', 
                background: 'none', 
                border: 'none', 
                fontSize: '16px', 
                cursor: 'pointer'
              }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={navStyle}>Login</Link>
              <Link to="/register" style={{...navStyle, background: 'rgba(255,255,255,0.2)', padding: '10px 20px', borderRadius: '25px' }}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

const navStyle = {
  color: 'white',
  textDecoration: 'none',
  padding: '10px 20px',
  borderRadius: '25px',
  transition: 'all 0.3s',
  fontWeight: '500'
};
