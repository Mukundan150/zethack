import React, { useState } from 'react';
import { supabase } from './supabaseClient';
import logo from './assets/zetpeak-logo.svg';

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) setError(error.message);
    else onLogin();
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
  <img src={logo} alt="Zetpeak Edge" style={{ width: 48, marginBottom: 12 }} />
        <h2>Zetpeak Edge</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <div className="auth-link">
          <a href="#" onClick={() => onLogin('signup')}>Sign up</a>
        </div>
        {error && <div className="auth-error">{error}</div>}
      </div>
    </div>
  );
}
