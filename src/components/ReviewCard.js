import React from 'react';
import './ReviewCard.css';

const ReviewCard = ({ review, companyId, companyName }) => {

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      if (i < rating) {
        stars.push(<span key={i} className="star full">★</span>);
      } else {
        stars.push(<span key={i} className="star empty">★</span>);
      }
    }
    return stars;
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const handleShare = async () => {
    const shareText = `Review by ${review.reviewerName} for ${companyName}:\n\n"${review.reviewText}"\n\nRating: ${review.rating}/5 ⭐`;
    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `Review for ${companyName}`,
          text: shareText,
          url: shareUrl
        });
      } catch (err) {
        copyToClipboard(shareText, shareUrl);
      }
    } else {
      copyToClipboard(shareText, shareUrl);
    }
  };

  const copyToClipboard = (text, url) => {
    const fullText = `${text}\n\nRead more: ${url}`;
    navigator.clipboard.writeText(fullText).then(() => {
      const button = document.querySelector(`[data-share-id="${review.id}"]`);
      if (button) {
        const originalText = button.innerHTML;
        button.innerHTML = '✓ Copied!';
        button.style.color = '#28a745';
        setTimeout(() => {
          button.innerHTML = originalText;
          button.style.color = '';
        }, 2000);
      }
    }).catch(() => {
      alert('Failed to copy. Please try again.');
    });
  };

  return (
    <div className="review-card">
      <div className="reviewer-avatar">
        {getInitials(review.reviewerName)}
      </div>
      <div className="review-content">
        <div className="review-header">
          <div className="reviewer-info">
            <h4 className="reviewer-name">{review.reviewerName}</h4>
            <p className="review-date">{review.date}, {review.time}</p>
          </div>
          <div className="review-rating">
            {renderStars(review.rating)}
          </div>
        </div>
        <p className="review-text">{review.reviewText}</p>
        <div className="review-actions">
          <button 
            className="share-btn"
            onClick={handleShare}
            data-share-id={review.id}
            aria-label="Share this review"
          >
            <span className="share-icon">🔗</span>
            <span>Share</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;

