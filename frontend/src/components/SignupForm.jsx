import React, { useState } from 'react';

export default function SignupForm({ onSignupSuccess, onViewChange }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password || !phone) {
      setError('Please fill in all fields.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (phone.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('http://localhost:8000/api/auth.php?action=register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password, phone }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        onSignupSuccess(data.user);
      } else {
        setError(data.message || 'Registration failed. Email might already exist.');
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
              <h3 className="mb-1" style={{ fontWeight: 800 }}>Create Account</h3>
              <p className="mb-0 text-white-50">Join StudentStay to find your perfect home</p>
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
                  <label className="form-label fw-semibold text-secondary small">Full Name</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-0"><i className="bi bi-person text-muted"></i></span>
                    <input 
                      type="text" 
                      className="form-control bg-light border-0 py-2" 
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required 
                    />
                  </div>
                </div>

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

                <div className="mb-3">
                  <label className="form-label fw-semibold text-secondary small">Phone Number</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-0"><i className="bi bi-telephone text-muted"></i></span>
                    <input 
                      type="tel" 
                      className="form-control bg-light border-0 py-2" 
                      placeholder="9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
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
                      placeholder="Minimum 6 characters"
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
                      Registering...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-person-plus"></i>
                      Sign Up
                    </>
                  )}
                </button>
              </form>
              
              <div className="text-center mt-4">
                <span className="text-muted small">Already have an account? </span>
                <a 
                  href="#" 
                  className="fw-bold text-primary text-decoration-none small"
                  onClick={(e) => { e.preventDefault(); onViewChange('login'); }}
                >
                  Login Instead
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
