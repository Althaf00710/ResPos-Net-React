import React, { useState, useEffect } from 'react';
import styles from './CustomerReviews.module.css';
import { fetchReviews } from '../../../API/ReviewAPI';

const CustomerReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);

  useEffect(() => {
    const loadReviews = async () => {
      try {
        const data = await fetchReviews();
        setReviews(data);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      }
    };

    loadReviews();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReviewIndex((prevIndex) => (prevIndex + 1) % reviews.length);
    }, 5000); // 5 s

    return () => clearInterval(interval);
  }, [reviews]);

  if (reviews.length === 0) {
    return <p>Loading reviews...</p>;
  }

  const currentReview = reviews[currentReviewIndex];

  return (
    <div className={styles.customerReviews}>
      <h2>Customer Reviews</h2>
      <div className={styles.review}>
        <h3>{currentReview.name}</h3>
        <div className={styles.stars}>
          {Array(currentReview.rating).fill('⭐')}
        </div>
        <p>{currentReview.reviewText}</p>
      </div>
    </div>
  );
};

export default CustomerReviews;
