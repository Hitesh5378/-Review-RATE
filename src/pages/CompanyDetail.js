import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import { useApp } from '../context/AppContext';
import { Header, ReviewCard, AddReview } from '../components';
import './CompanyDetail.css';

const CompanyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { companies } = useApp();
  const [showAddReview, setShowAddReview] = useState(false);
  const [sortBy, setSortBy] = useState('date');

  const company = companies.find(c => c.id === parseInt(id));

  if (!company) {
    return (
      <div className="company-detail-page">
        <Header />
        <div className="content">
          <p>Company not found</p>
          <button onClick={() => navigate('/')}>Back to List</button>
        </div>
      </div>
    );
  }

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

  const sortedReviews = [...company.reviews].sort((a, b) => {
    if (sortBy === 'date') {
      const parseDate = (dateStr) => {
        const [day, month, year] = dateStr.split('-').map(Number);
        return new Date(year, month - 1, day);
      };
      const dateA = parseDate(a.date);
      const dateB = parseDate(b.date);
      if (dateB.getTime() !== dateA.getTime()) {
        return dateB - dateA;
      }
      const [hoursA, minsA] = a.time.split(':').map(Number);
      const [hoursB, minsB] = b.time.split(':').map(Number);
      const timeA = hoursA * 60 + minsA;
      const timeB = hoursB * 60 + minsB;
      return timeB - timeA;
    } else if (sortBy === 'rating') {
      return b.rating - a.rating;
    }
    return 0;
  });

  const formatDate = (dateString) => {
    if (dateString && dateString.includes('-') && dateString.split('-').length === 3) {
      const parts = dateString.split('-');
      if (parts[0].length === 2 && parts[1].length === 2) {
        return dateString;
      }
    }
    try {
      const date = new Date(dateString);
      if (!isNaN(date.getTime())) {
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
      }
    } catch (e) {
    }
    return dateString;
  };

  return (
    <div className="company-detail-page">
      <Header />
      <div className="content">
        <div className="company-detail-card">
          <div className="company-header">
            <div className="company-logo-large" style={{ backgroundColor: company.logoColor || '#7b2cbf' }}>
              {company.logo || (company.name ? company.name.charAt(0).toUpperCase() : '?')}
            </div>
            <div className="company-details">
              <h1 className="company-name-large">{company.name}</h1>
              <p className="company-address-large">
                <span className="location-icon">📍</span>
                {company.address}
              </p>
              <div className="company-rating-large">
                <span className="rating-value-large">{company.rating}</span>
                <div className="stars-large">{renderStars(company.rating)}</div>
                {company.reviews && company.reviews.length > 0 && (
                  <span className="review-count-large">{company.reviews.length} Reviews</span>
                )}
              </div>
              <div className="company-meta-large">
                <p className="founded-date-large">
                  Founded on {company.foundedDate || 'N/A'}
                </p>
                <button 
                  className="add-review-btn"
                  onClick={() => setShowAddReview(!showAddReview)}
                >
                  + Add Review
                </button>
              </div>
            </div>
          </div>

          {showAddReview && (
            <AddReview 
              companyId={company.id} 
              onClose={() => setShowAddReview(false)}
            />
          )}

          <div className="reviews-section">
            <div className="reviews-header">
              <div className="result-count">Result Found: {sortedReviews.length}</div>
              {sortedReviews.length > 0 && (
                <div className="sort-section">
                  <label>Sort:</label>
                  <select 
                    className="sort-dropdown"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="date">Date</option>
                    <option value="rating">Rating</option>
                  </select>
                </div>
              )}
            </div>
            <div className="reviews-list">
              {sortedReviews.length > 0 ? (
                sortedReviews.map(review => (
                  <ReviewCard 
                    key={review.id} 
                    review={review} 
                    companyId={company.id}
                    companyName={company.name}
                  />
                ))
              ) : (
                <p className="no-reviews">No reviews yet. Be the first to review!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDetail;

