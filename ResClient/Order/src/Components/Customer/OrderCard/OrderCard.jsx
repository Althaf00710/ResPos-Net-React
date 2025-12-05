import React, { useState } from 'react';
import styles from './OrderCard.module.css'; 
import OrderDetailsModal from './OrderDetailsModal';

// Example images for each status (you can replace them with actual images)
import deliveredImg from './delivered.png';
import onYourWayImg from './onYourWay.png';
import pickedUpImg from './pickedUp.png';
import readyToPickupImg from './readyToPickup.png';
import confirmedImg from './confirmed.png';
import preparingImg from './preparing.jpg';
import servingImg from './serving.png';
import doneImg from './done.png';

// Utility function to map status
const getStatusLabel = (orderType, status) => {
  if (orderType === 'Delivery') {
    if (status === 'Done') return 'Delivered';
    if (status === 'Serving') return 'On your way';
  }

  if (orderType === 'TakeAway') {
    if (status === 'Done') return 'Picked Up';
    if (status === 'Serving') return 'Ready to Pickup';
  }

  if (orderType === 'DineIn') {
    if (status === 'Done') return 'Served';
  }

  return status; // Default return if no mapping needed
};

// Utility function to map status to images
const getStatusImage = (status) => {
  switch (status) {
    case 'Delivered':
      return deliveredImg;
    case 'On your way':
      return onYourWayImg;
    case 'Picked Up':
      return pickedUpImg;
    case 'Ready to Pickup':
      return readyToPickupImg;
    case 'Confirmed':
      return confirmedImg;
    case 'Preparing':
      return preparingImg;
    case 'Serving':
      return servingImg;
    case 'Done':
      return doneImg;
    default:
      return confirmedImg; // Fallback image
  }
};

// Utility function to map status to border class
const getBorderClass = (status) => {
  switch (status) {
    case 'Delivered':
      return styles.borderDelivered;
    case 'On your way':
      return styles.borderOnYourWay;
    case 'Picked Up':
      return styles.borderPickedUp;
    case 'Ready to Pickup':
      return styles.borderReadyToPickup;
    case 'Served':
      return styles.borderServed;
    case 'Confirmed':
      return styles.borderConfirmed;
    case 'Preparing':
      return styles.borderPreparing;
    case 'Serving':
      return styles.borderServing;
    default:
      return styles.borderConfirmed;
  }
};

const OrderCard = ({ order }) => {
  const [isModalOpen, setIsModalOpen] = useState(false); // State to control modal visibility
  const statusLabel = getStatusLabel(order.orderType, order.status); 
  const statusImage = getStatusImage(statusLabel); 
  const borderClass = getBorderClass(statusLabel); 

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <div className={`${styles.orderCard}`} onClick={openModal}>
        <div className={`${styles.orderCardHeader} ${borderClass}`}>
          <span className={`${styles.status} ${styles[statusLabel]}`}>{statusLabel}</span>
        </div>
        <div className={styles.orderCardBody}>
          <img src={statusImage} alt={statusLabel} className={styles.statusImage} />
          <p className={styles.orderNo}>#{order.orderIdentifier}</p>
          <p>{new Date(order.orderDate).toLocaleString()}</p>
          <p className={styles.pricecard}>Rs. {`${(order.total).toFixed(2)}`}</p>
        </div>
      </div>

      {isModalOpen && <OrderDetailsModal order={order} onClose={closeModal} />}
    </>
  );
};

export default OrderCard;