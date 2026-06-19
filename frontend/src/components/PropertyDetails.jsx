import React, { useState, useEffect } from 'react';

export default function PropertyDetails({ propertyId, onBack, onShortlistToggle, isLoggedIn, onViewChange }) {
  const [property, setProperty] = useState(null);
  const [activeImage, setActiveImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [interestedCount, setInterestedCount] = useState(0);
  const [isInterested, setIsInterested] = useState(false);

  useEffect(() => {
    fetchPropertyDetails();
  }, [propertyId]);

  const fetchPropertyDetails = async () => {
    setLoading(true);
    setError('');
    try {
      // In local testing, session credentials must be sent
      const response = await fetch(`http://localhost:8000/api/properties.php?id=${propertyId}`, {
        headers: {
          'Accept': 'application/json',
        }
      });
      const data = await response.json();
      
      if (response.ok && data.success) {
        setProperty(data.property);
        setActiveImage(data.property.image);
        setInterestedCount(data.property.interested_count || 0);
        setIsInterested(data.property.is_interested || false);
      } else {
        setError(data.message || 'Failed to fetch property details.');
      }
    } catch (err) {
      setError('Connection to properties server failed.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInterestToggle = async () => {
    if (!isLoggedIn) {
      onViewChange('login');
      return;
    }

    try {
      const response = await onShortlistToggle(property.id);
      if (response && response.success) {
        setIsInterested(response.is_interested);
        setInterestedCount(prev => response.is_interested ? prev + 1 : prev - 1);
      }
    } catch (err) {
      console.error('Failed to toggle interest in detail view', err);
    }
  };

  const getAmenityIcon = (name) => {
    const n = name.toLowerCase();
    if (n.includes('wi-fi') || n.includes('internet')) return 'bi-wifi';
    if (n.includes('air conditioning') || n.includes('ac')) return 'bi-wind';
    if (n.includes('washroom') || n.includes('bathroom')) return 'bi-droplet';
    if (n.includes('meal') || n.includes('food')) return 'bi-egg-fried';
    if (n.includes('security') || n.includes('cctv')) return 'bi-shield-lock';
    if (n.includes('laundry') || n.includes('washing')) return 'bi-water';
    if (n.includes('gym')) return 'bi-activity';
    if (n.includes('power')) return 'bi-lightning-charge';
    if (n.includes('housekeeping') || n.includes('cleaning')) return 'bi-brush';
    return 'bi-check-circle-fill';
  };

  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner-border custom-spinner" role="status">
          <span className="visually-hidden">Loading property details...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-danger d-inline-block px-5 border-0 shadow-sm">
          <i className="bi bi-exclamation-triangle-fill fs-4 d-block mb-2"></i>
          <div>{error}</div>
        </div>
        <div className="mt-3">
          <button className="btn btn-primary" onClick={onBack}>Go Back</button>
        </div>
      </div>
    );
  }

  if (!property) return null;

  return (
    <div className="container py-5 animated-fade-in">
      {/* Back Link */}
      <button className="btn btn-outline-primary mb-4 d-flex align-items-center gap-2" onClick={onBack}>
        <i className="bi bi-arrow-left"></i> Back to Listings
      </button>

      <div className="row g-4">
        {/* Left Side: Images and Description */}
        <div className="col-lg-8">
          <div className="details-gallery-main mb-3 bg-light">
            <img 
              src={activeImage} 
              alt={property.name} 
              className="w-100 h-100 object-fit-cover"
              style={{ objectFit: 'cover' }}
            />
          </div>

          {/* Thumbnail list */}
          {property.images && property.images.length > 1 && (
            <div className="row g-2 mb-4">
              {property.images.map((img, idx) => (
                <div className="col-3 col-sm-2" key={idx}>
                  <div 
                    className={`details-gallery-thumb ${activeImage === img ? 'active' : ''}`}
                    onClick={() => setActiveImage(img)}
                  >
                    <img src={img} alt={`${property.name}-${idx}`} className="w-100 h-100 object-fit-cover" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Description Card */}
          <div className="card border-0 shadow-sm p-4 rounded-4 bg-white mb-4">
            <h4 className="fw-bold mb-3">About Accommodation</h4>
            <p className="text-secondary" style={{ lineHeight: '1.7', fontSize: '1.05rem' }}>
              {property.description}
            </p>
          </div>

          {/* Amenities Card */}
          <div className="card border-0 shadow-sm p-4 rounded-4 bg-white mb-4">
            <h4 className="fw-bold mb-3">Amenities Included</h4>
            <div className="d-flex flex-wrap gap-3">
              {property.amenities && property.amenities.length > 0 ? (
                property.amenities.map((amenity) => (
                  <span className="amenity-pill" key={amenity.id || amenity.name}>
                    <i className={`bi ${getAmenityIcon(amenity.name)} text-primary`}></i>
                    {amenity.name}
                  </span>
                ))
              ) : (
                <span className="text-muted">Standard hostel amenities included.</span>
              )}
            </div>
          </div>
          
          {/* Custom Styled simulated Map */}
          <div className="card border-0 shadow-sm p-4 rounded-4 bg-white">
            <h4 className="fw-bold mb-3">Location Map</h4>
            <div className="position-relative bg-light rounded-4 overflow-hidden" style={{ height: '300px', border: '1px solid #e2e8f0' }}>
              
              {/* Fake Map Elements */}
              <div 
                className="w-100 h-100 d-flex flex-column align-items-center justify-content-center"
                style={{
                  backgroundImage: 'radial-gradient(#cbd5e1 1.5px, transparent 1.5px), radial-gradient(#cbd5e1 1.5px, #f8fafc 1.5px)',
                  backgroundSize: '24px 24px',
                  backgroundPosition: '0 0, 12px 12px'
                }}
              >
                {/* Simulated roads using lines */}
                <div style={{ position: 'absolute', top: '30%', left: '0', width: '100%', height: '8px', backgroundColor: '#e2e8f0' }}></div>
                <div style={{ position: 'absolute', top: '70%', left: '0', width: '100%', height: '8px', backgroundColor: '#e2e8f0' }}></div>
                <div style={{ position: 'absolute', top: '0', left: '40%', width: '8px', height: '100%', backgroundColor: '#e2e8f0' }}></div>
                
                {/* Map Pin and Pulse */}
                <div className="position-relative d-flex align-items-center justify-content-center" style={{ zIndex: 10 }}>
                  <div 
                    className="position-absolute rounded-circle bg-primary opacity-25"
                    style={{
                      width: '60px',
                      height: '60px',
                      animation: 'ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite'
                    }}
                  ></div>
                  <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center shadow-lg" style={{ width: '40px', height: '40px' }}>
                    <i className="bi bi-geo-alt-fill fs-5"></i>
                  </div>
                </div>

                <div className="mt-3 text-center bg-white px-3 py-2 rounded-pill shadow-sm border" style={{ zIndex: 10 }}>
                  <span className="fw-bold text-dark small">{property.address || 'Property Location'}</span>
                  <div className="text-muted" style={{ fontSize: '0.75rem' }}>{property.city}, India</div>
                </div>
              </div>

              {/* Ping Animation Helper */}
              <style>{`
                @keyframes ping {
                  0% { transform: scale(1); opacity: 0.5; }
                  70%, 100% { transform: scale(2); opacity: 0; }
                }
              `}</style>
            </div>
          </div>
        </div>

        {/* Right Side: Price, Interest, Contact info */}
        <div className="col-lg-4">
          <div className="position-sticky" style={{ top: '100px' }}>
            
            {/* Action Card (Price, Shortlist, etc.) */}
            <div className="card border-0 shadow-sm p-4 rounded-4 bg-white mb-4 text-center">
              <span className="text-secondary small fw-semibold uppercase tracking-wider mb-1">MONTHLY RENT</span>
              <h2 className="fw-extrabold text-primary mb-3" style={{ fontSize: '2.5rem', fontFamily: 'var(--font-heading)' }}>
                ₹{parseInt(property.price).toLocaleString('en-IN')}
                <span className="text-muted fs-6 fw-normal">/month</span>
              </h2>

              <div className="d-flex align-items-center justify-content-center gap-2 mb-4 bg-light py-2 px-3 rounded-pill">
                <span className={`badge ${property.gender === 'Boys' ? 'bg-boys' : property.gender === 'Girls' ? 'bg-girls' : 'bg-unisex'} px-3 py-2 rounded-pill`}>
                  {property.gender} Sharing
                </span>
                <span className="text-muted">|</span>
                <span className="fw-bold text-dark small d-flex align-items-center gap-1">
                  <i className="bi bi-star-fill text-warning"></i>
                  {parseFloat(property.rating).toFixed(1)} / 5.0 Rating
                </span>
              </div>

              {/* Interest Button */}
              <button 
                className={`btn btn-lg w-100 py-3 mb-3 d-flex align-items-center justify-content-center gap-2 ${
                  isInterested ? 'btn-danger' : 'btn-primary'
                }`}
                onClick={handleInterestToggle}
              >
                <i className={`bi ${isInterested ? 'bi-heart-fill' : 'bi-heart'}`}></i>
                {isInterested ? 'Remove Interest' : 'I am Interested'}
              </button>

              <div className="text-muted small">
                <i className="bi bi-people-fill me-2"></i>
                <span className="fw-bold text-dark">{interestedCount}</span> students have shown interest
              </div>
            </div>

            {/* Owner Contact Information Card */}
            <div className="card border-0 shadow-sm p-4 rounded-4 bg-white">
              <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
                <i className="bi bi-person-lines-fill text-primary"></i>
                Contact Owner / Manager
              </h5>

              <div className="d-flex flex-column gap-3 mt-2">
                <div className="d-flex align-items-start gap-3">
                  <div className="bg-light p-2.5 rounded-circle text-primary">
                    <i className="bi bi-telephone-fill"></i>
                  </div>
                  <div>
                    <span className="text-muted d-block small">Phone Number</span>
                    <span className="fw-bold text-dark">{property.contact_phone}</span>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3">
                  <div className="bg-light p-2.5 rounded-circle text-primary">
                    <i className="bi bi-envelope-fill"></i>
                  </div>
                  <div>
                    <span className="text-muted d-block small">Email Address</span>
                    <span className="fw-bold text-dark text-break">{property.contact_email}</span>
                  </div>
                </div>

                <div className="mt-2 pt-3 border-top text-center text-muted small" style={{ fontSize: '0.8rem' }}>
                  Mention <strong>StudentStay</strong> when calling to get exclusive student discounts.
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
