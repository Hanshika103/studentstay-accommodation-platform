import React from 'react';

export default function Footer({ onViewChange }) {
  return (
    <footer className="bg-dark text-white pt-5 pb-4 mt-5">
      <div className="container text-md-left">
        <div className="row text-md-left">
          
          <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 font-weight-bold text-info" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700 }}>
              StudentStay
            </h5>
            <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
              StudentStay is a premier accommodation discovery platform designed specifically for students to find cozy, verified, and budget-friendly PG and hostel listings across India.
            </p>
          </div>

          <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mt-3">
            <h6 className="text-uppercase mb-4 font-weight-bold text-info" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600 }}>
              Quick Links
            </h6>
            <p>
              <a href="#" onClick={(e) => { e.preventDefault(); onViewChange('home'); }} className="text-muted text-decoration-none" style={{ fontSize: '0.9rem' }}>Home</a>
            </p>
            <p>
              <a href="#" onClick={(e) => { e.preventDefault(); onViewChange('browse'); }} className="text-muted text-decoration-none" style={{ fontSize: '0.9rem' }}>Browse PGs</a>
            </p>
            <p>
              <a href="#" onClick={(e) => { e.preventDefault(); onViewChange('shortlist'); }} className="text-muted text-decoration-none" style={{ fontSize: '0.9rem' }}>My Shortlist</a>
            </p>
          </div>

          <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mt-3">
            <h6 className="text-uppercase mb-4 font-weight-bold text-info" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600 }}>
              Popular Cities
            </h6>
            <p>
              <a href="#" onClick={(e) => { e.preventDefault(); onViewChange('browse'); }} className="text-muted text-decoration-none" style={{ fontSize: '0.9rem' }}>Bangalore</a>
            </p>
            <p>
              <a href="#" onClick={(e) => { e.preventDefault(); onViewChange('browse'); }} className="text-muted text-decoration-none" style={{ fontSize: '0.9rem' }}>Delhi NCR</a>
            </p>
            <p>
              <a href="#" onClick={(e) => { e.preventDefault(); onViewChange('browse'); }} className="text-muted text-decoration-none" style={{ fontSize: '0.9rem' }}>Mumbai</a>
            </p>
            <p>
              <a href="#" onClick={(e) => { e.preventDefault(); onViewChange('browse'); }} className="text-muted text-decoration-none" style={{ fontSize: '0.9rem' }}>Pune</a>
            </p>
          </div>

          <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mt-3">
            <h6 className="text-uppercase mb-4 font-weight-bold text-info" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600 }}>
              Contact Us
            </h6>
            <p className="text-muted" style={{ fontSize: '0.9rem' }}>
              <i className="bi bi-house-door-fill me-2"></i> 101, Tech Park, Koramangala, Bangalore, India
            </p>
            <p className="text-muted" style={{ fontSize: '0.9rem' }}>
              <i className="bi bi-envelope-fill me-2"></i> support@studentstay.com
            </p>
            <p className="text-muted" style={{ fontSize: '0.9rem' }}>
              <i className="bi bi-telephone-fill me-2"></i> +91 98765 43210
            </p>
          </div>
          
        </div>

        <hr className="mb-4" style={{ borderColor: 'rgba(255,255,255,0.1)' }} />

        <div className="row align-items-center">
          <div className="col-md-7 col-lg-8">
            <p className="text-muted" style={{ fontSize: '0.85rem' }}>
              &copy; {new Date().getFullYear()} StudentStay Platform. All Rights Reserved. Built with <i className="bi bi-heart-fill text-danger"></i> for students.
            </p>
          </div>

          <div className="col-md-5 col-lg-4">
            <div className="text-md-end">
              <ul className="list-unstyled list-inline mb-0">
                <li className="list-inline-item">
                  <a href="#" className="btn-floating btn-sm text-muted" style={{ fontSize: '1.2rem' }}><i className="bi bi-facebook"></i></a>
                </li>
                <li className="list-inline-item">
                  <a href="#" className="btn-floating btn-sm text-muted" style={{ fontSize: '1.2rem' }}><i className="bi bi-twitter-x"></i></a>
                </li>
                <li className="list-inline-item">
                  <a href="#" className="btn-floating btn-sm text-muted" style={{ fontSize: '1.2rem' }}><i className="bi bi-instagram"></i></a>
                </li>
                <li className="list-inline-item">
                  <a href="#" className="btn-floating btn-sm text-muted" style={{ fontSize: '1.2rem' }}><i className="bi bi-linkedin"></i></a>
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
