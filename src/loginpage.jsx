import React, { useState } from 'react';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Demo login - Decisytra');
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      background: 'linear-gradient(135deg, #8c8d8d 0%, #1a2f4a 50%, #0d1f35 100%)',
      fontFamily: 'Inter, -apple-system, sans-serif',
    }}>
      <div style={{
        width: '100%',
        maxWidth: '420px',
        padding: '48px 40px',
        borderRadius: '24px',
        background: 'rgba(255,255,255,0.06)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 30px 80px -20px rgba(0,0,0,0.8)',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#ffffff', letterSpacing: '-0.5px' }}>Decisytra</div>
          <div style={{ fontSize: '12px', fontWeight: '600', color: 'rgba(148,163,184,0.8)', textTransform: 'uppercase', letterSpacing: '3px', marginTop: '4px' }}>Financial Intelligence</div>
        </div>

        <div style={{ marginBottom: '28px' }}>
          <div style={{ fontSize: '24px', fontWeight: '600', color: '#f1f5f9', marginBottom: '4px' }}>Welcome back</div>
          <div style={{ fontSize: '14px', color: 'rgba(148,163,184,0.7)' }}>Sign in to access your dashboard</div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', color: 'rgba(226,232,240,0.8)', marginBottom: '6px' }}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
              style={{
                width: '100%',
                padding: '14px 16px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
                color: '#f1f5f9',
                fontSize: '15px',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <label style={{ fontSize: '13px', fontWeight: '500', color: 'rgba(226,232,240,0.8)' }}>Password</label>
              <a href="/forgot-password" style={{ fontSize: '12px', color: '#64748b', textDecoration: 'none' }}>Forgot?</a>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="........"
              required
              style={{
                width: '100%',
                padding: '14px 16px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
                color: '#f1f5f9',
                fontSize: '15px',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '16px',
              background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              boxShadow: '0 8px 24px rgba(37,99,235,0.3)',
            }}
          >
            Log in
          </button>
        </form>

        <div style={{
          marginTop: '32px',
          paddingTop: '24px',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          textAlign: 'center',
          fontSize: '13px',
          color: 'rgba(148,163,184,0.6)',
        }}>
          Don't have an account? <a href="/signup" style={{ color: '#475569', textDecoration: 'none', fontWeight: '600' }}>Sign Up</a>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;