import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import PropertyCard from './components/PropertyCard.jsx';
import FilterPanel from './components/FilterPanel.jsx';
import LoginForm from './components/LoginForm.jsx';
import SignupForm from './components/SignupForm.jsx';
import PropertyDetails from './components/PropertyDetails.jsx';
import ShortlistComponent from './components/ShortlistComponent.jsx';

export default function App() {
  // Navigation & User State
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState('home'); // 'home', 'browse', 'details', 'login', 'signup', 'shortlist'
  const [selectedPropertyId, setSelectedPropertyId] = useState(null);
  
  // Data State
  const [properties, setProperties] = useState([]);
  const [cities, setCities] = useState([]);
  const [shortlistCount, setShortlistCount] = useState(0);
  const [loadingProperties, setLoadingProperties] = useState(false);
  
  // Filters State
  const [filters, setFilters] = useState({
    search: '',
    city: '',
    budget: 25000,
    gender: 'Any'
  });

  // UI Toast State
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // On App Mount
  useEffect(() => {
    checkUserProfile();
    fetchProperties(filters);
  }, []);

  // Fetch shortlist count when user changes
  useEffect(() => {
    if (user) {
      fetchShortlistCount();
    } else {
      setShortlistCount(0);
    }
  }, [user]);

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 3500);
  };

  const checkUserProfile = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/auth.php?action=profile');
      const data = await response.json();
      if (response.ok && data.authenticated) {
        setUser(data.user);
      }
    } catch (err) {
      console.log('User session not initialized yet.');
    }
  };

  const fetchShortlistCount = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/interest.php');
      const data = await response.json();
      if (response.ok && data.success) {
        setShortlistCount(data.properties ? data.properties.length : 0);
      }
    } catch (err) {
      console.error('Failed to load shortlist count', err);
    }
  };

  const fetchProperties = async (activeFilters) => {
    setLoadingProperties(true);
    try {
      const { search, city, budget, gender } = activeFilters;
      let url = `http://localhost:8000/api/properties.php?max_budget=${budget}`;
      if (city) url += `&city=${encodeURIComponent(city)}`;
      if (gender && gender !== 'Any') url += `&gender=${encodeURIComponent(gender)}`;
      if (search) url += `&search=${encodeURIComponent(search)}`;

      const response = await fetch(url);
      const data = await response.json();

      if (response.ok && data.success) {
        setProperties(data.properties || []);
        if (data.cities) {
          setCities(data.cities);
        }
      }
    } catch (err) {
      console.error('Failed to load properties', err);
    } finally {
      setLoadingProperties(false);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    fetchProperties(newFilters);
  };

  const handleShortlistToggle = async (propertyId) => {
    if (!user) {
      showToast('Please login to shortlist accommodations.', 'danger');
      setCurrentView('login');
      return null;
    }

    try {
      const response = await fetch('http://localhost:8000/api/interest.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ property_id: propertyId })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Toggle property listing state locally for instant UI update
        setProperties(prev => prev.map(p => {
          if (p.id === propertyId) {
            return { ...p, is_interested: data.is_interested };
          }
          return p;
        }));

        // Update shortlist count
        fetchShortlistCount();
        
        showToast(data.message, data.is_interested ? 'success' : 'info');
        return data;
      } else {
        showToast(data.message || 'Action failed.', 'danger');
        return null;
      }
    } catch (err) {
      showToast('Connection error. Could not save preference.', 'danger');
      console.error(err);
      return null;
    }
  };

  const handleLogout = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/auth.php?action=logout', {
        method: 'POST'
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setUser(null);
        showToast('Logged out successfully.');
        setCurrentView('home');
        
        // Refresh properties to clear user interested flags
        fetchProperties(filters);
      }
    } catch (err) {
      showToast('Logout failed. Connection error.', 'danger');
    }
  };

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    showToast(`Welcome back, ${userData.name}!`);
    setCurrentView('browse');
    fetchProperties(filters); // refresh listings with personal shortlists
  };

  const handleSignupSuccess = (userData) => {
    setUser(userData);
    showToast(`Account created! Welcome, ${userData.name}!`);
    setCurrentView('browse');
    fetchProperties(filters);
  };

  const handlePropertyCardClick = (id) => {
    setSelectedPropertyId(id);
    setCurrentView('details');
  };

  // Preset search from Home page Hero
  const handleHomeSearch = (searchCity, searchSharing) => {
    const updatedFilters = {
      ...filters,
      city: searchCity,
      gender: searchSharing
    };
    setFilters(updatedFilters);
    fetchProperties(updatedFilters);
    setCurrentView('browse');
  };

  // Render Sub-Views
  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <HomeView 
            cities={cities} 
            featuredProperties={properties.slice(0, 3)} 
            onSearch={handleHomeSearch}
            onPropertyClick={handlePropertyCardClick}
            onShortlistToggle={handleShortlistToggle}
            isLoggedIn={!!user}
            onViewChange={setCurrentView}
          />
        );
      case 'browse':
        return (
          <div className="container py-5 animated-fade-in">
            <div className="row g-4">
              <div className="col-lg-4 col-xl-3">
                <FilterPanel 
                  cities={cities} 
                  onFilterChange={handleFilterChange}
                  initialFilters={filters}
                />
              </div>
              <div className="col-lg-8 col-xl-9">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h4 className="fw-bold mb-0">
                    Showing {properties.length} PG Listings
                  </h4>
                </div>

                {loadingProperties ? (
                  <div className="spinner-container">
                    <div className="spinner-border custom-spinner" role="status">
                      <span className="visually-hidden">Loading PGs...</span>
                    </div>
                  </div>
                ) : properties.length === 0 ? (
                  <div className="text-center py-5 bg-white rounded-4 shadow-sm">
                    <div className="mb-4" style={{ fontSize: '4rem' }}>🔍</div>
                    <h5>No accommodations matched your filters</h5>
                    <p className="text-muted">Try adjusting your budget or city selectors.</p>
                  </div>
                ) : (
                  <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">
                    {properties.map(p => (
                      <div className="col" key={p.id}>
                        <PropertyCard 
                          property={p}
                          onPropertyClick={handlePropertyCardClick}
                          onShortlistToggle={handleShortlistToggle}
                          isLoggedIn={!!user}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      case 'details':
        return (
          <PropertyDetails 
            propertyId={selectedPropertyId}
            onBack={() => setCurrentView('browse')}
            onShortlistToggle={handleShortlistToggle}
            isLoggedIn={!!user}
            onViewChange={setCurrentView}
          />
        );
      case 'login':
        return (
          <LoginForm 
            onLoginSuccess={handleLoginSuccess}
            onViewChange={setCurrentView}
          />
        );
      case 'signup':
        return (
          <SignupForm 
            onSignupSuccess={handleSignupSuccess}
            onViewChange={setCurrentView}
          />
        );
      case 'shortlist':
        return (
          <ShortlistComponent 
            onPropertyClick={handlePropertyCardClick}
            onShortlistToggle={handleShortlistToggle}
            isLoggedIn={!!user}
            onViewChange={setCurrentView}
          />
        );
      default:
        return <div>Page not found.</div>;
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Navbar 
        user={user} 
        onLogout={handleLogout} 
        currentView={currentView}
        onViewChange={setCurrentView}
        shortlistCount={shortlistCount}
      />

      {/* Dynamic Toast Alert */}
      {toast.show && (
        <div 
          className={`alert alert-${toast.type} position-fixed start-50 translate-middle-x border-0 shadow-lg px-4 py-3 d-flex align-items-center gap-2`}
          style={{ top: '85px', zIndex: 2000, borderRadius: '50px', animation: 'fadeInUp 0.3s ease' }}
          role="alert"
        >
          {toast.type === 'success' && <i className="bi bi-check-circle-fill text-white fs-5"></i>}
          {toast.type === 'danger' && <i className="bi bi-exclamation-triangle-fill text-white fs-5"></i>}
          {toast.type === 'info' && <i className="bi bi-info-circle-fill text-white fs-5"></i>}
          <span className="fw-semibold text-white">{toast.message}</span>
        </div>
      )}

      {/* Main Page Area */}
      <main className="flex-grow-1">
        {renderView()}
      </main>

      <Footer onViewChange={setCurrentView} />
    </div>
  );
}

// Sub-Component: Home Landing Page
function HomeView({ cities, featuredProperties, onSearch, onPropertyClick, onShortlistToggle, isLoggedIn, onViewChange }) {
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedSharing, setSelectedSharing] = useState('Any');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onSearch(selectedCity, selectedSharing);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-5 mb-lg-0 animated-fade-in">
              <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill fw-bold mb-3">
                🏡 Simplified PG & Hostel Finder
              </span>
              <h1 className="hero-title mb-4">
                Find Your Perfect <br />Home Away From Home
              </h1>
              <p className="text-secondary fs-5 mb-4" style={{ lineHeight: '1.6' }}>
                Discover verified premium co-living student spaces, hostels, and PGs with all modern amenities at affordable monthly rent rates.
              </p>
              
              <div className="d-flex gap-3">
                <button className="btn btn-primary btn-lg" onClick={() => onViewChange('browse')}>
                  Browse All Rooms
                </button>
                <button className="btn btn-outline-primary btn-lg" onClick={() => onViewChange('signup')}>
                  Get Started
                </button>
              </div>
            </div>
            
            <div className="col-lg-6 animated-fade-in d-none d-lg-block">
              <div className="position-relative">
                <div 
                  className="position-absolute bg-primary opacity-10 rounded-circle" 
                  style={{ width: '400px', height: '400px', top: '-50px', right: '-50px', zIndex: -1 }}
                ></div>
                <img 
                  src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80" 
                  alt="Student Co-Living" 
                  className="img-fluid rounded-5 shadow-lg border-white border-5"
                  style={{ maxHeight: '420px', width: '100%', objectFit: 'cover' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Search Container */}
      <section className="container mb-5">
        <form onSubmit={handleSearchSubmit} className="search-container mx-auto" style={{ maxWidth: '900px' }}>
          <div className="row g-3 align-items-center">
            {/* City Search */}
            <div className="col-md-5">
              <div className="search-input-group">
                <i className="bi bi-geo-alt-fill text-primary fs-4 ms-2"></i>
                <div className="w-100">
                  <label className="form-label mb-0 text-muted small fw-semibold">CITY LOCATION</label>
                  <select 
                    className="form-select border-0 bg-transparent p-0 fw-bold"
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                  >
                    <option value="">Which city are you going to?</option>
                    {cities.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Sharing Type Selector */}
            <div className="col-md-4">
              <div className="search-input-group">
                <i className="bi bi-people-fill text-primary fs-4 ms-2"></i>
                <div className="w-100">
                  <label className="form-label mb-0 text-muted small fw-semibold">SHARING TYPE</label>
                  <select 
                    className="form-select border-0 bg-transparent p-0 fw-bold"
                    value={selectedSharing}
                    onChange={(e) => setSelectedSharing(e.target.value)}
                  >
                    <option value="Any">Any Sharing Type</option>
                    <option value="Boys">Boys Only</option>
                    <option value="Girls">Girls Only</option>
                    <option value="Unisex">Unisex Co-living</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Search Action Button */}
            <div className="col-md-3">
              <button type="submit" className="btn btn-primary w-100 py-3 d-flex align-items-center justify-content-center gap-2">
                <i className="bi bi-search"></i>
                Search PG
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* Featured Properties Section */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <span className="text-primary fw-bold uppercase tracking-wider text-xs">HIGHEST RATED</span>
            <h2 className="fw-bold fs-2" style={{ fontFamily: 'var(--font-heading)' }}>
              Featured Student Accommodations
            </h2>
            <p className="text-muted">Highly recommended PGs liked by hundreds of verified students.</p>
          </div>

          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {featuredProperties.map(p => (
              <div className="col" key={p.id}>
                <PropertyCard 
                  property={p}
                  onPropertyClick={onPropertyClick}
                  onShortlistToggle={onShortlistToggle}
                  isLoggedIn={isLoggedIn}
                />
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <button className="btn btn-outline-primary px-5 py-2.5" onClick={() => onViewChange('browse')}>
              View All PG Listings <i className="bi bi-arrow-right ms-2"></i>
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials or Stats Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row g-4 text-center">
            <div className="col-md-4">
              <h2 className="fw-extrabold text-primary mb-1" style={{ fontSize: '3rem', fontFamily: 'var(--font-heading)' }}>15K+</h2>
              <span className="text-muted fw-bold">Students Assisted</span>
            </div>
            <div className="col-md-4">
              <h2 className="fw-extrabold text-primary mb-1" style={{ fontSize: '3rem', fontFamily: 'var(--font-heading)' }}>500+</h2>
              <span className="text-muted fw-bold">Verified PG Properties</span>
            </div>
            <div className="col-md-4">
              <h2 className="fw-extrabold text-primary mb-1" style={{ fontSize: '3rem', fontFamily: 'var(--font-heading)' }}>4.8★</h2>
              <span className="text-muted fw-bold">Average Student Rating</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
