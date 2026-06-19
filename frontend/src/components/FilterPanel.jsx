import React, { useState, useEffect } from 'react';

export default function FilterPanel({ cities, onFilterChange, initialFilters }) {
  const [search, setSearch] = useState(initialFilters.search || '');
  const [city, setCity] = useState(initialFilters.city || '');
  const [budget, setBudget] = useState(initialFilters.budget || 25000);
  const [gender, setGender] = useState(initialFilters.gender || 'Any');

  // Trigger parent update when filters change
  useEffect(() => {
    onFilterChange({
      search,
      city,
      budget,
      gender
    });
  }, [search, city, budget, gender]);

  const handleReset = () => {
    setSearch('');
    setCity('');
    setBudget(25000);
    setGender('Any');
  };

  return (
    <div className="card glass-card border-0 p-4 rounded-4 shadow-sm mb-4">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <h5 className="mb-0 fw-bold d-flex align-items-center gap-2">
          <i className="bi bi-sliders2 text-primary"></i>
          Filter Properties
        </h5>
        <button 
          className="btn btn-sm btn-link text-muted text-decoration-none fw-semibold p-0"
          onClick={handleReset}
        >
          Reset All
        </button>
      </div>

      {/* Search Input */}
      <div className="mb-4">
        <label className="form-label fw-bold text-secondary small">Search PG / Area</label>
        <div className="input-group">
          <span className="input-group-text bg-light border-0"><i className="bi bi-search text-muted"></i></span>
          <input 
            type="text" 
            className="form-control bg-light border-0 py-2" 
            placeholder="Search by name, location..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* City Dropdown */}
      <div className="mb-4">
        <label className="form-label fw-bold text-secondary small">Select City</label>
        <div className="input-group">
          <span className="input-group-text bg-light border-0"><i className="bi bi-geo-alt text-muted"></i></span>
          <select 
            className="form-select bg-light border-0 py-2"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            <option value="">All Cities</option>
            {cities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Budget Slider */}
      <div className="mb-4">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <label className="form-label fw-bold text-secondary small mb-0">Max Budget (Monthly)</label>
          <span className="badge bg-primary px-2.5 py-1.5 fw-bold" style={{ fontSize: '0.85rem' }}>
            ₹{budget.toLocaleString('en-IN')}
          </span>
        </div>
        <input 
          type="range" 
          className="form-range" 
          min="5000" 
          max="25000" 
          step="500"
          value={budget}
          onChange={(e) => setBudget(parseInt(e.target.value))}
        />
        <div className="d-flex justify-content-between text-muted small mt-1">
          <span>₹5,000</span>
          <span>₹25,000</span>
        </div>
      </div>

      {/* Gender Selection */}
      <div>
        <label className="form-label fw-bold text-secondary small mb-2 d-block">Sharing Type</label>
        
        <div className="d-flex flex-column gap-2">
          {['Any', 'Boys', 'Girls', 'Unisex'].map((g) => (
            <div key={g} className="form-check form-check-inline m-0">
              <input 
                className="form-check-input" 
                type="radio" 
                name="genderRadio" 
                id={`gender-${g}`} 
                value={g}
                checked={gender === g}
                onChange={() => setGender(g)}
              />
              <label className="form-check-label fw-semibold text-dark small" htmlFor={`gender-${g}`}>
                {g === 'Any' ? 'Any Sharing' : `${g} Only`}
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
