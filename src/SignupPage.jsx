import React, { useState } from 'react';
import { supabase } from './supabaseClient';
import logo from './assets/zetpeak-logo.svg';

export default function SignupPage({ onSignup }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const { error } = await supabase.auth.signUp({ email, password });
    setLoading(false);
    if (error) setError(error.message);
    else onSignup();
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <img src={logo} alt="Zetpeak Edge" style={{ width: 48, marginBottom: 12 }} />
        <h2>Zetpeak Edge</h2>
        <form onSubmit={handleSignup}>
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
            {loading ? 'Signing up...' : 'Sign Up'}
          </button>
        </form>
        <div className="auth-link">
          <a href="#" onClick={() => onSignup('login')}>Back to Login</a>
        </div>
        {error && <div className="auth-error">{error}</div>}
      </div>
    </div>
  );
}
