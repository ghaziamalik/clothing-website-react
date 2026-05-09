
// src/App.jsx - INDIVIDUAL IMPORTS (WORKS IMMEDIATELY)
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Men from './pages/Men.jsx';
import Women from './pages/Women.jsx';
import Kids from './pages/Kids.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Admin from './pages/Admin.jsx';
import Cart from './pages/Cart.jsx';

const Navbar = () => {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const location = useLocation();

  return (
    <nav style={{
      background: 'linear-gradient(135deg, #D4A017 0%, #B8860B 100%)',
      padding: '1rem 2rem',
      boxShadow: '0 4px 20px rgba(212,160,23,0.3)'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <Link to="/" style={{ fontSize: '1.8rem', fontWeight: 'bold', color: 'white', textDecoration: 'none' }}>
          👗 FashionHub
        </Link>
        
        <div style={{ display: 'flex', gap: '1rem', marginLeft: 'auto' }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none', padding: '0.5rem 1rem', borderRadius: '25px', 
            background: location.pathname === '/' ? 'rgba(255,255,255,0.2)' : 'transparent' }}>
            🏠 Home
          </Link>
          <Link to="/men" style={{ color: 'white', textDecoration: 'none', padding: '0.5rem 1rem', borderRadius: '25px',
            background: location.pathname === '/men' ? 'rgba(255,255,255,0.2)' : 'transparent' }}>
            👔 Men
          </Link>
          <Link to="/women" style={{ color: 'white', textDecoration: 'none', padding: '0.5rem 1rem', borderRadius: '25px',
            background: location.pathname === '/women' ? 'rgba(255,255,255,0.2)' : 'transparent' }}>
            👗 Women
          </Link>
          <Link to="/kids" style={{ color: 'white', textDecoration: 'none', padding: '0.5rem 1rem', borderRadius: '25px',
            background: location.pathname === '/kids' ? 'rgba(255,255,255,0.2)' : 'transparent' }}>
            👶 Kids
          </Link>
          <Link to="/cart" style={{ color: 'white', textDecoration: 'none', padding: '0.5rem 1rem', borderRadius: '25px' }}>
            🛒 Cart
          </Link>
          {!user ? (
            <>
              <Link to="/login" style={{ color: 'white', textDecoration: 'none', padding: '0.5rem 1rem', borderRadius: '25px',
                background: location.pathname === '/login' ? 'rgba(255,255,255,0.2)' : 'transparent' }}>
                Login
              </Link>
              <Link to="/register" style={{ color: 'white', textDecoration: 'none', padding: '0.5rem 1rem', borderRadius: '25px',
                background: location.pathname === '/register' ? 'rgba(255,255,255,0.2)' : 'transparent' }}>
                Register
              </Link>
            </>
          ) : (
            <>
              <span style={{ color: 'white' }}>👋 {user.email}</span>
              {user.role === 'admin' && (
                <Link to="/admin" style={{ color: 'white', textDecoration: 'none', padding: '0.5rem 1rem', borderRadius: '25px',
                  background: location.pathname === '/admin' ? 'rgba(255,255,255,0.2)' : 'transparent' }}>
                  ⚙️ Admin
                </Link>
              )}
              <button onClick={() => {
                localStorage.removeItem('user');
                window.location.href = '/';
              }} style={{
                color: 'white', background: 'transparent', border: '1px solid white', padding: '0.5rem 1rem',
                borderRadius: '25px', cursor: 'pointer'
              }}>
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer style={{
    // background: '#333',
    color: 'white',
    padding: '2rem',
    textAlign: 'center',
    marginTop: '4rem'
  }}>
    {/* <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <p>&copy; 2025 FashionHub. All rights reserved.</p>
    </div> */}
  </footer>
);

export default function App() {
  return (
    <Router>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main style={{ flex: 1, background: '#f8f9fa' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/men" element={<Men />} />
            <Route path="/women" element={<Women />} />
            <Route path="/kids" element={<Kids />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
