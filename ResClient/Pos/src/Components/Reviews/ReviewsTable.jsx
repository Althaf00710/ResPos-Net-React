import React, { useEffect, useState } from "react";
import { fetchReviews, ToggleReviews } from "../../Api/ReviewApi";
import ToggleButton from "../Common/ToggleButton/ToggleButton"; 
import Dropdown from "../Common/Dropdown/Dropdown"; 
import ReviewModal from "./ReviewModal";
import { Bar } from "react-chartjs-2"; 
import 'chart.js/auto'; 
import styles from './ReviewsTable.module.css'; 
import { format, subDays } from 'date-fns'; 

const sortingOptions = [
  { id: 'all', name: 'Show All' },
  { id: 'asc', name: 'Lowest to Highest' },
  { id: 'desc', name: 'Highest to Lowest' }
];

function ReviewsTable() {
  const [reviews, setReviews] = useState([]);
  const [sortOrder, setSortOrder] = useState('all'); // State for sorting order
  const [isModalOpen, setIsModalOpen] = useState(false); // State for modal visibility
  const [selectedReviewText, setSelectedReviewText] = useState(''); // State for selected review text

  useEffect(() => {
    const getReviews = async () => {
      try {
        const response = await fetchReviews();
        setReviews(response);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      }
    };

    getReviews();
  }, []);

  const handleToggle = async (id, currentStatus) => {
    try {
      const updatedStatus = !currentStatus; // Toggle the status
      await ToggleReviews(id, updatedStatus ); // Pass the updated status
      setReviews((prevReviews) =>
        prevReviews.map((review) =>
          review.id === id ? { ...review, isApproved: updatedStatus } : review
        )
      );
    } catch (error) {
      console.error("Error updating review status:", error);
    }
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <span key={index} className={index < rating ? styles.filledStar : styles.emptyStar}>
        ★
      </span>
    ));
  };

  const handleSortChange = (event) => {
    setSortOrder(event.target.value);
  };

  // Sort reviews based on reviewDate by default (latest on top), then apply rating sort if selected
  const sortedReviews = [...reviews]
    .sort((a, b) => new Date(b.reviewDate) - new Date(a.reviewDate)) // Sort by date, latest first
    .sort((a, b) => {
      if (sortOrder === 'all') {
        return 0; // No additional sorting, show latest by date
      }
      if (sortOrder === 'asc') {
        return a.rating - b.rating; // Sort by rating ascending
      } else {
        return b.rating - a.rating; // Sort by rating descending
      }
    });

  // Calculate the review frequency over the last 5 days
  const today = new Date();
  const lastFiveDays = Array.from({ length: 5 }, (_, i) => subDays(today, i)).reverse();

  const reviewsPerDay = lastFiveDays.map(date => {
    const formattedDate = format(date, 'yyyy-MM-dd');
    return {
      date: formattedDate,
      count: reviews.filter(review => format(new Date(review.reviewDate), 'yyyy-MM-dd') === formattedDate).length
    };
  });

  // Create data for the bar chart of review frequency
  const reviewFrequencyData = {
    labels: reviewsPerDay.map(day => day.date),
    datasets: [
      {
        label: 'Number of Reviews',
        data: reviewsPerDay.map(day => day.count),
        backgroundColor: '#2196f3',
        hoverBackgroundColor: '#64b5f6',
      }
    ]
  };

  // Frequency of Ratings Calculation
  const ratingFrequencies = [1, 2, 3, 4, 5].map(rating => ({
    rating,
    count: reviews.filter(review => review.rating === rating).length
  }));

  // Create data for the bar chart of rating frequency
  const ratingsData = {
    labels: ratingFrequencies.map(rf => `★`.repeat(rf.rating)),
    datasets: [
      {
        label: 'Frequency of Ratings',
        data: ratingFrequencies.map(rf => rf.count),
        backgroundColor: '#ff9800',
        hoverBackgroundColor: '#ffb74d',
      }
    ]
  };

  // Function to open the modal and set the review text
  const openModal = (reviewText) => {
    setSelectedReviewText(reviewText);
    setIsModalOpen(true);
  };

  return (
    <div>
      <h1>Reviews</h1>
      <Dropdown 
        label="Sort By Rating" 
        options={sortingOptions} 
        value={sortOrder} 
        onChange={handleSortChange} 
      />
      <table className={styles.reviewsTable}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Order No</th>
            <th>Rating</th>
            <th>Review Date</th>
            <th>Review Text</th>
            <th>Approved</th>
          </tr>
        </thead>
        <tbody>
          {sortedReviews.map((review) => (
            <tr key={review.id}>
              <td>{review.name}</td>
              <td>{review.orderIdentifier}</td>
              <td>{renderStars(review.rating)}</td>
              <td>{new Date(review.reviewDate).toLocaleString()}</td>
              <td>
                <button className={styles.ReviewButton} onClick={() => openModal(review.reviewText)}>View</button>
              </td>
              <td>
                <ToggleButton
                  checked={review.isApproved}
                  onChange={() => handleToggle(review.id, review.isApproved)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Flex container for the charts */}
      <div className={styles.chartContainer}>

        {/* Render the Bar chart for Review Frequency in the last 5 days */}
        <div className={styles.chartItem}>
          <h3>Review Frequency in Last 5 Days</h3>
          <Bar data={reviewFrequencyData} />
        </div>

        {/* Render the Bar chart for Ratings Frequency */}
        <div className={styles.chartItem}>
          <h3>Frequency of Ratings</h3>
          <Bar data={ratingsData} />
        </div>
      </div>

      {/* Render the Modal for viewing review text */}
      <ReviewModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h3>Review Text</h3>
        <p>{selectedReviewText}</p>
      </ReviewModal>
    </div>
  );
}

export default ReviewsTable;
