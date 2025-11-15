import React from 'react';
import { useNavigate } from 'react-router-dom';

import './CompanyCard.css';

const CompanyCard = ({ company }) => {
  const navigate = useNavigate();

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star full">★</span>);
    }
    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>);
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">★</span>);
    }
    return stars;
  };

  const displayLogo = company.logo || (company.name ? company.name.charAt(0).toUpperCase() : '?');

  return (
    <div className="company-card">
      <div className="company-logo" style={{ backgroundColor: company.logoColor || '#7b2cbf' }}>
        {displayLogo}
      </div>
      <div className="company-info">
        <h3 className="company-name">{company.name}</h3>
        <p className="company-address">
          <span className="location-icon">📍</span>
          {company.address}
        </p>
        <div className="company-rating">
          <span className="rating-value">{company.rating > 0 ? company.rating : '0.0'}</span>
          <div className="stars">{renderStars(company.rating || 0)}</div>
          {company.reviews && company.reviews.length > 0 ? (
            <span className="review-count">{company.reviews.length} Reviews</span>
          ) : (
            <span className="review-count" style={{ color: '#999' }}>No reviews yet</span>
          )}
        </div>
      </div>
      <div className="company-meta">
        <p className="founded-date">
          {company.foundedDate ? `Founded on ${company.foundedDate}` : `Reg. Date ${company.foundedDate || 'N/A'}`}
        </p>
        <button 
          className="detail-review-btn"
          onClick={() => navigate(`/company/${company.id}`)}
        >
          Detail Review
        </button>
      </div>
    </div>
  );
};

export default CompanyCard;

