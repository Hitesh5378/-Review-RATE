import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

import { useApp } from '../context/AppContext';
import { Header, CompanyCard } from '../components';
import './CompanyList.css';

const CompanyList = () => {
  const { companies } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [cityInput, setCityInput] = useState('');
  const [filterCity, setFilterCity] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const companyRefs = useRef({});

  useEffect(() => {
    if (location.state?.scrollToCompany) {
      const companyId = location.state.scrollToCompany;
      
      setTimeout(() => {
        const element = companyRefs.current[companyId];
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          element.style.backgroundColor = '#f0f0ff';
          setTimeout(() => {
            element.style.backgroundColor = '';
          }, 2000);
        }
      }, 200);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, navigate, location.pathname]);

  const handleFindCompany = () => {
    setFilterCity(cityInput);
  };

  const handleClearFilter = () => {
    setFilterCity('');
    setCityInput('');
  };

  const filteredCompanies = companies
    .filter(company => {
      if (!filterCity || filterCity.trim() === '') {
        return true;
      }
      const cityToMatch = filterCity.toLowerCase().split(',')[0].trim();
      if (!company.city) {
        return false;
      }
      const companyCity = company.city.toLowerCase().trim();
      return companyCity.includes(cityToMatch) || cityToMatch.includes(companyCity);
    })
    .sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      } else if (sortBy === 'rating') {
        return b.rating - a.rating;
      } else if (sortBy === 'date') {
        return b.id - a.id;
      }
      return 0;
    });

  return (
    <div className="company-list-page">
      <Header />
      <div className="content">
        <div className="search-filter-section">
          <div className="search-filters">
            <div className="city-input-group">
              <label className="city-label">Select City</label>
              <div className="city-input-wrapper">
                <input
                  type="text"
                  className="city-input"
                  value={cityInput}
                  onChange={(e) => setCityInput(e.target.value)}
                  placeholder="Search by city"
                />
                <svg className="location-icon-input" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 0C4.03 0 0 4.03 0 9C0 13.97 9 18 9 18C9 18 18 13.97 18 9C18 4.03 13.97 0 9 0ZM9 12C7.34 12 6 10.66 6 9C6 7.34 7.34 6 9 6C10.66 6 12 7.34 12 9C12 10.66 10.66 12 9 12Z" fill="#7b2cbf"/>
                </svg>
              </div>
            </div>
            <button 
              className="find-company-btn"
              onClick={handleFindCompany}
            >
              Find Company
            </button>
            {filterCity && (
              <button 
                className="clear-filter-btn"
                onClick={handleClearFilter}
                style={{
                  padding: '12px 20px',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  background: '#ffffff',
                  color: '#666',
                  transition: 'all 0.2s'
                }}
                onMouseOver={(e) => {
                  e.target.style.borderColor = '#7b2cbf';
                  e.target.style.color = '#7b2cbf';
                }}
                onMouseOut={(e) => {
                  e.target.style.borderColor = '#ddd';
                  e.target.style.color = '#666';
                }}
              >
                Clear Filter
              </button>
            )}
          </div>
          <div className="add-company-wrapper">
            <button 
              className="add-company-btn"
              onClick={() => navigate('/add-company')}
            >
              + Add Company
            </button>
          </div>
          <div className="sort-section">
            <label className="sort-label">Sort:</label>
            <select 
              className="sort-dropdown"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="name">Name</option>
              <option value="rating">Rating</option>
              <option value="date">Date</option>
            </select>
          </div>
        </div>
        {location.state?.message && (
          <div className="success-message" style={{
            backgroundColor: '#d4edda',
            color: '#155724',
            padding: '12px 20px',
            borderRadius: '5px',
            marginBottom: '20px',
            border: '1px solid #c3e6cb'
          }}>
            {location.state.message}
          </div>
        )}
        <div className="result-count">
          Result Found: {filteredCompanies.length}
        </div>
        <div className="companies-container">
          {filteredCompanies.map(company => (
            <div 
              key={company.id} 
              ref={el => companyRefs.current[company.id] = el}
              style={{ transition: 'background-color 0.3s' }}
            >
              <CompanyCard company={company} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompanyList;

