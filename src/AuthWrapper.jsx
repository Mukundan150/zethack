import React, { useState } from 'react';
import LoginPage from './LoginPage';
import SignupPage from './SignupPage';

export default function AuthWrapper({ onAuthSuccess }) {
  const [mode, setMode] = useState('login');

  return mode === 'login' ? (
    <LoginPage onLogin={m => m === 'signup' ? setMode('signup') : onAuthSuccess()} />
  ) : (
    <SignupPage onSignup={m => m === 'login' ? setMode('login') : onAuthSuccess()} />
  );
}
