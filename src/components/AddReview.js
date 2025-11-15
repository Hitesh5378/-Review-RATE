import React, { useState } from 'react';

import { useApp } from '../context/AppContext';
import './AddReview.css';

const AddReview = ({ companyId, onClose }) => {
  const { addReview } = useApp();
  const [formData, setFormData] = useState({
    reviewerName: '',
    rating: 5,
    reviewText: '',
    subject: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRatingChange = (rating) => {
    setFormData({
      ...formData,
      rating: rating
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.reviewerName && formData.reviewText) {
      const now = new Date();
      const date = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${now.getFullYear()}`;
      const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      
      addReview(companyId, {
        ...formData,
        date,
        time,
        profilePic: formData.reviewerName.substring(0, 2).toUpperCase()
      });
      
      setFormData({
        reviewerName: '',
        rating: 5,
        reviewText: '',
        subject: ''
      });
      onClose();
    } else {
      alert('Please fill in all required fields');
    }
  };

  const renderStarInput = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span
          key={i}
          className={`star-input ${i <= formData.rating ? 'active' : ''}`}
          onClick={() => handleRatingChange(i)}
        >
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="add-review-form-container">
      <h3>Add Review</h3>
      <form onSubmit={handleSubmit} className="add-review-form">
        <div className="form-group">
          <label>Full Name *</label>
          <input
            type="text"
            name="reviewerName"
            value={formData.reviewerName}
            onChange={handleChange}
            required
            placeholder="Enter your full name"
          />
        </div>
        <div className="form-group">
          <label>Subject</label>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Enter review subject"
          />
        </div>
        <div className="form-group">
          <label>Rating *</label>
          <div className="star-rating-input">
            {renderStarInput()}
            <span className="rating-value-display">{formData.rating} / 5</span>
          </div>
        </div>
        <div className="form-group">
          <label>Review Text *</label>
          <textarea
            name="reviewText"
            value={formData.reviewText}
            onChange={handleChange}
            required
            rows="5"
            placeholder="Write your review here..."
          />
        </div>
        <div className="form-actions">
          <button type="button" onClick={onClose} className="cancel-btn">
            Cancel
          </button>
          <button type="submit" className="submit-btn">
            Submit Review
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddReview;

