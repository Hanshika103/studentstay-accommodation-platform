import React, { useState } from 'react';

export default function LoginForm({ onLoginSuccess, onViewChange }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    setLoading(true);

    try {
      // Direct call to PHP API using fetch/axios (using relative path or absolute API URL)
      // Since PHP is running on port 8000, we'll hit http://localhost:8000/api/auth.php?action=login
      const response = await fetch('http://localhost:8000/api/auth.php?action=login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        onLoginSuccess(data.user);
      } else {
        setError(data.message || 'Login failed. Please check your credentials.');
      }
    } catch (err) {
      setError('Connection to auth server failed. Make sure PHP API is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card auth-card animated-fade-in">
            <div className="auth-header">
              <h3 className="mb-1" style={{ fontWeight: 800 }}>Welcome Back</h3>
              <p className="mb-0 text-white-50">Log in to search and shortlist accommodations</p>
            </div>
            <div className="auth-body">
              {error && (
                <div className="alert alert-danger d-flex align-items-center gap-2 border-0 shadow-sm" role="alert">
                  <i className="bi bi-exclamation-triangle-fill"></i>
                  <div>{error}</div>
                </div>
              )}
              
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold text-secondary small">Email Address</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-0"><i className="bi bi-envelope text-muted"></i></span>
                    <input 
                      type="email" 
                      className="form-control bg-light border-0 py-2" 
                      placeholder="name@university.edu"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required 
                    />
                  </div>
                </div>
                
                <div className="mb-4">
                  <label className="form-label fw-semibold text-secondary small">Password</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-0"><i className="bi bi-lock text-muted"></i></span>
                    <input 
                      type="password" 
                      className="form-control bg-light border-0 py-2" 
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required 
                    />
                  </div>
                </div>
                
                <button 
                  type="submit" 
                  className="btn btn-primary w-100 py-2 d-flex align-items-center justify-content-center gap-2"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                      Logging in...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-box-arrow-in-right"></i>
                      Login
                    </>
                  )}
                </button>
              </form>
              
              <div className="text-center mt-4">
                <span className="text-muted small">Don't have an account? </span>
                <a 
                  href="#" 
                  className="fw-bold text-primary text-decoration-none small"
                  onClick={(e) => { e.preventDefault(); onViewChange('signup'); }}
                >
                  Sign Up Free
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
