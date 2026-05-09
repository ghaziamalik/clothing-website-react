

// src/pages/OrderConfirm.jsx
export default function OrderConfirm() {
  return (
    <div style={{ padding: '100px 20px', textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
      <div style={{
        background: 'white',
        padding: '60px',
        borderRadius: '20px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
        borderTop: '8px solid #D4A017'
      }}>
        <div style={{ fontSize: '80px', marginBottom: '30px' }}>✅</div>
        <h1 style={{ color: '#D4A017', marginBottom: '20px' }}>Order Confirmed!</h1>
        <p style={{ fontSize: '20px', color: '#666', marginBottom: '40px' }}>
          Thank you for your purchase. Your order has been placed successfully!
        </p>
        <a href="/" style={{
          display: 'inline-block',
          padding: '20px 50px',
          background: '#D4A017',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '12px',
          fontSize: '18px',
          fontWeight: 'bold'
        }}>
          Continue Shopping
        </a>
      </div>
    </div>
  );
}
