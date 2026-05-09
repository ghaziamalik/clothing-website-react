// src/components/LoginForm.jsx
import { useState } from 'react';
import { loginUser } from '../services/api';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const data = await loginUser({ email, password });
      // save to localStorage so rest of app can read role
      localStorage.setItem('user', JSON.stringify(data));
      if (data.role === 'admin') {
        setMessage('Logged in as admin');
      } else {
        setMessage('Logged in as user');
      }
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit">Login</button>
      {message && <p>{message}</p>}
    </form>
  );
}
