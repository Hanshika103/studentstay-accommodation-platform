import React, { useState, useEffect } from 'react';
import PropertyCard from './PropertyCard.jsx';

export default function ShortlistComponent({ onPropertyClick, onShortlistToggle, isLoggedIn, onViewChange }) {
  const [shortlisted, setShortlisted] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchShortlist();
  }, []);

  const fetchShortlist = async () => {
    setLoading(true);
    setError('');
    try {
      // Direct call to PHP API
      const response = await fetch('http://localhost:8000/api/interest.php', {
        headers: {
          'Accept': 'application/json',
        }
      });
      const data = await response.json();

      if (response.ok && data.success) {
        setShortlisted(data.properties || []);
      } else {
        setError(data.message || 'Failed to fetch shortlisted properties.');
      }
    } catch (err) {
      setError('Connection to server failed. Ensure PHP backend is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleShortlistRemove = async (id) => {
    try {
      const result = await onShortlistToggle(id);
      if (result && result.success && !result.is_interested) {
        // Instant UI update: filter out the removed item from local state
        setShortlisted(prev => prev.filter(item => item.id !== id));
      }
    } catch (err) {
      console.error('Failed to remove item from shortlist', err);
    }
  };

  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner-border custom-spinner" role="status">
          <span className="visually-hidden">Loading shortlist...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5 animated-fade-in">
      <div className="text-center mb-5">
        <h2 className="fw-bold" style={{ fontFamily: 'var(--font-heading)' }}>
          My <span style={{ color: 'var(--primary-color)' }}>Shortlisted</span> Accommodations
        </h2>
        <p className="text-muted">Directly manage PG accommodations you are interested in.</p>
      </div>

      {error && (
        <div className="alert alert-danger border-0 shadow-sm mb-4" role="alert">
          {error}
        </div>
      )}

      {shortlisted.length === 0 ? (
        <div className="text-center py-5">
          <div className="mb-4" style={{ fontSize: '4rem' }}>❤️</div>
          <h4>Your Shortlist is Empty</h4>
          <p className="text-secondary mb-4">You haven't shown interest in any PG rooms yet.</p>
          <button 
            className="btn btn-primary" 
            onClick={() => onViewChange('browse')}
          >
            Browse Properties
          </button>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {shortlisted.map(property => (
            <div className="col" key={property.id}>
              <PropertyCard 
                property={property}
                onPropertyClick={onPropertyClick}
                onShortlistToggle={handleShortlistRemove}
                isLoggedIn={isLoggedIn}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
