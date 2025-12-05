import React, { useState } from 'react';
import styles from './OrderDetailsModal.module.css'; 
import { CreateReviews } from '../../../API/ReviewAPI';

const OrderDetailsModal = ({ order, onClose }) => {
  const [reviewData, setReviewData] = useState({ rating: '', reviewText: '' });

  // Function to handle review form change
  const handleReviewChange = (e) => {
    const { name, value } = e.target;
    setReviewData({ ...reviewData, [name]: value });
  };

  // Function to submit the review
  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      const customerId = localStorage.getItem('customerId'); // Retrieve customerId from localStorage
      
      if (!customerId) {
        alert('Customer not logged in.');
        return;
      }
  
      await CreateReviews({
        customerId,  // Add customerId from localStorage
        orderId: order.orderIdentifier,  // Use order's identifier
        rating: reviewData.rating,  // Get the rating from form data
        reviewText: reviewData.reviewText,  // Get the review text from form data
      });
  
      alert('Review submitted successfully');
      onClose(); // Close the modal after submitting
    } catch (err) {
      console.error('Error submitting review:', err);
    }
  };
  

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <h3>Order Details</h3>
        <button className={styles.closeButton} onClick={onClose}>X</button>
        
        {/* Order Items */}
        <div className={styles.orderItems}>
          <ul>
            {order.orderItems.map(item => (
              <li key={item.orderItemId}>
                {item.foodItemName} x {item.quantity}
              </li>
            ))}
          </ul>
        </div>

        {/* Conditionally render review form if the order is "done" */}
        {order.status === 'Done' && (
          <div className={styles.reviewSection}>
            <h4>Leave a Review</h4>
            <form onSubmit={handleReviewSubmit}>
              <label>
                Rating (1-5):
                <input 
                  type="number" 
                  name="rating" 
                  value={reviewData.rating} 
                  onChange={handleReviewChange} 
                  min="1" 
                  max="5" 
                  required 
                />
              </label>
              <label>
                Review:
                <textarea 
                  name="reviewText" 
                  value={reviewData.reviewText} 
                  onChange={handleReviewChange} 
                  required 
                />
              </label>
              <button type="submit" className={styles.submitReviewButton}>Submit Review</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderDetailsModal;
