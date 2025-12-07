import React, { useState } from 'react';
import { useAdmin } from '../Context/AdminContext';
import './AdminLogin.css';

export default function AdminLogin() {
  const { login, isAdmin, logout } = useAdmin();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    if (login(username, password)) {
      setUsername('');
      setPassword('');
    } else {
      setError('نام کاربری یا رمز عبور اشتباه است');
    }
  };

  if (isAdmin) {
    return (
      <div className="admin-login-bar">
        <span className="admin-status">ورود به عنوان مدیر</span>
        <button className="btn btn-secondary" onClick={logout}>
          خروج
        </button>
      </div>
    );
  }

  return (
    <div className="admin-login-container">
      <form onSubmit={handleLogin} className="admin-login-form">
        <h2>ورود مدیر</h2>
        {error && <div className="error-message">{error}</div>}
        <div className="form-group">
          <label>نام کاربری:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            placeholder="admin"
          />
        </div>
        <div className="form-group">
          <label>رمز عبور:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="admin123"
          />
        </div>
        <button type="submit" className="btn btn-primary">
          ورود
        </button>
      </form>
    </div>
  );
}


