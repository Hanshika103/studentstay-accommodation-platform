import React from 'react';

export default function Navbar({ user, onLogout, currentView, onViewChange, shortlistCount }) {
  return (
    <nav className="navbar navbar-expand-lg glass-nav py-3">
      <div className="container">
        <a 
          className="navbar-brand d-flex align-items-center gap-2" 
          href="#" 
          onClick={(e) => { e.preventDefault(); onViewChange('home'); }}
        >
          <span style={{ fontSize: '1.8rem' }}>🏠</span>
          <span className="fw-extrabold fs-4 tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>
            Student<span style={{ color: 'var(--primary-color)' }}>Stay</span>
          </span>
        </a>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav" 
          aria-controls="navbarNav" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4">
            <li className="nav-item">
              <a 
                className={`nav-link fw-semibold px-3 ${currentView === 'home' ? 'active text-primary' : 'text-dark'}`} 
                href="#"
                onClick={(e) => { e.preventDefault(); onViewChange('home'); }}
              >
                Home
              </a>
            </li>
            <li className="nav-item">
              <a 
                className={`nav-link fw-semibold px-3 ${currentView === 'browse' ? 'active text-primary' : 'text-dark'}`} 
                href="#"
                onClick={(e) => { e.preventDefault(); onViewChange('browse'); }}
              >
                Browse PGs
              </a>
            </li>
            {user && (
              <li className="nav-item">
                <a 
                  className={`nav-link fw-semibold px-3 position-relative ${currentView === 'shortlist' ? 'active text-primary' : 'text-dark'}`} 
                  href="#"
                  onClick={(e) => { e.preventDefault(); onViewChange('shortlist'); }}
                >
                  My Shortlist
                  {shortlistCount > 0 && (
                    <span className="position-absolute top-1 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.7rem' }}>
                      {shortlistCount}
                    </span>
                  )}
                </a>
              </li>
            )}
          </ul>
          
          <div className="d-flex align-items-center gap-3">
            {user ? (
              <div className="dropdown">
                <button 
                  className="btn btn-outline-primary dropdown-toggle d-flex align-items-center gap-2" 
                  type="button" 
                  id="userDropdown" 
                  data-bs-toggle="dropdown" 
                  aria-expanded="false"
                >
                  <i className="bi bi-person-circle"></i>
                  Hi, {user.name.split(' ')[0]}
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0 mt-2" aria-labelledby="userDropdown">
                  <li>
                    <span className="dropdown-item-text text-muted small">
                      <i className="bi bi-envelope me-2"></i>{user.email}
                    </span>
                  </li>
                  <li>
                    <span className="dropdown-item-text text-muted small">
                      <i className="bi bi-phone me-2"></i>{user.phone}
                    </span>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button 
                      className="dropdown-item text-danger d-flex align-items-center gap-2 fw-semibold" 
                      onClick={onLogout}
                    >
                      <i className="bi bi-box-arrow-right"></i>
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <>
                <button 
                  className="btn btn-link text-dark text-decoration-none fw-semibold" 
                  onClick={() => onViewChange('login')}
                >
                  Login
                </button>
                <button 
                  className="btn btn-primary" 
                  onClick={() => onViewChange('signup')}
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
