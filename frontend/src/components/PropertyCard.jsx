import React from 'react';

export default function PropertyCard({ property, onPropertyClick, onShortlistToggle, isLoggedIn }) {
  const { id, name, city, price, gender, rating, image, available, is_interested } = property;

  const handleShortlistClick = (e) => {
    e.stopPropagation();
    onShortlistToggle(id);
  };

  const getGenderBadgeClass = (genderType) => {
    switch (genderType) {
      case 'Boys': return 'bg-boys';
      case 'Girls': return 'bg-girls';
      default: return 'bg-unisex';
    }
  };

  return (
    <div 
      className="card pg-card h-100 cursor-pointer" 
      onClick={() => onPropertyClick(id)}
      style={{ cursor: 'pointer' }}
    >
      <div className="pg-img-container">
        {/* Gender Badge */}
        <span className={`pg-badge-gender ${getGenderBadgeClass(gender)}`}>
          {gender === 'Boys' && <i className="bi bi-gender-male me-1"></i>}
          {gender === 'Girls' && <i className="bi bi-gender-female me-1"></i>}
          {gender === 'Unisex' && <i className="bi bi-gender-ambiguous me-1"></i>}
          {gender}
        </span>
        
        {/* Rating Badge */}
        <span className="pg-badge-rating">
          <i className="bi bi-star-fill text-warning me-1"></i>
          {parseFloat(rating).toFixed(1)}
        </span>

        {/* Availability Status */}
        {available === 1 ? (
          <span className="pg-badge-available">Available Now</span>
        ) : (
          <span className="pg-badge-filled">Filled/Occupied</span>
        )}

        {/* Shortlist/Heart Button */}
        <button 
          className={`pg-shortlist-btn ${is_interested ? 'active' : ''}`}
          onClick={handleShortlistClick}
          title={isLoggedIn ? (is_interested ? 'Remove from shortlist' : 'Add to shortlist') : 'Login to shortlist'}
        >
          <i className={`bi ${is_interested ? 'bi-heart-fill' : 'bi-heart'}`}></i>
        </button>

        {/* Property Image */}
        <img 
          src={image} 
          alt={name} 
          className="pg-img" 
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80';
          }}
        />
      </div>

      <div className="pg-card-body d-flex flex-column justify-content-between h-100">
        <div>
          <div className="d-flex align-items-center justify-content-between mb-2">
            <span className="text-muted small fw-semibold">
              <i className="bi bi-geo-alt-fill text-danger me-1"></i>
              {city}
            </span>
          </div>
          
          <h5 className="card-title text-truncate fw-bold mb-2" title={name} style={{ fontSize: '1.1rem' }}>
            {name}
          </h5>
        </div>

        <div className="mt-3 pt-3 border-top d-flex align-items-center justify-content-between">
          <div>
            <span className="pg-price-tag">₹{parseInt(price).toLocaleString('en-IN')}</span>
            <span className="pg-price-period">/month</span>
          </div>
          <span className="btn btn-sm btn-outline-primary py-1 px-3" style={{ fontSize: '0.85rem' }}>
            View Details
          </span>
        </div>
      </div>
    </div>
  );
}
