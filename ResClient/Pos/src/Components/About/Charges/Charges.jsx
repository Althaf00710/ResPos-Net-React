import React, { useEffect, useState } from "react";
import { fetchCharges, updateDeliveryCharge, updateServiceCharge } from "../../../Api/AboutApi";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPencilAlt } from '@fortawesome/free-solid-svg-icons';
import styles from './Charges.module.css'; // Adjust based on your CSS file

function Charges() {
  const [serviceCharge, setServiceCharge] = useState(0);
  const [deliveryCharge, setDeliveryCharge] = useState(0);
  const [error, setError] = useState('');

  // Fetch initial charges when the component mounts
  useEffect(() => {
    const loadCharges = async () => {
      try {
        const { serviceCharge, deliveryCharge } = await fetchCharges();
        setServiceCharge(serviceCharge);
        setDeliveryCharge(deliveryCharge);
      } catch (err) {
        console.error("Error fetching charges:", err);
        setError("Error fetching charges. Please try again.");
      }
    };

    loadCharges();
  }, []);

  // Handle input change for service charge
  const handleServiceChargeChange = (e) => {
    const value = parseFloat(e.target.value);
    if (value >= 0 && value <= 100) {
      setServiceCharge(value);
      setError('');
    } else {
      setError('Service charge must be between 0 and 100.');
    }
  };

  // Handle input change for delivery charge
  const handleDeliveryChargeChange = (e) => {
    const value = parseFloat(e.target.value);
    if (value >= 0 && value <= 100) {
      setDeliveryCharge(value);
      setError('');
    } else {
      setError('Delivery charge must be between 0 and 100.');
    }
  };

  // Update service charge
  const handleUpdateServiceCharge = async () => {
    try {
      await updateServiceCharge(serviceCharge);
      alert('Service charge updated successfully!');
    } catch (err) {
      console.error("Error updating service charge:", err);
      setError('Error updating service charge. Please try again.');
    }
  };

  // Update delivery charge
  const handleUpdateDeliveryCharge = async () => {
    try {
      await updateDeliveryCharge(deliveryCharge);
      alert('Delivery charge updated successfully!');
    } catch (err) {
      console.error("Error updating delivery charge:", err);
      setError('Error updating delivery charge. Please try again.');
    }
  };

  return (
    <div className={styles.chargesContainer}>
      <h2>Update Charges</h2>
      {error && <div className={styles.error}>{error}</div>}
      <div className={styles.inputGroup}>
        <label>Service Charge (%):</label>
        <input
          type="number"
          value={serviceCharge}
          onChange={handleServiceChargeChange}
          min="0"
          max="100"
        />
        <button 
          className={styles.editButton} 
          onClick={handleUpdateServiceCharge}
        >
          <FontAwesomeIcon icon={faPencilAlt} /> Edit
        </button>
      </div>
      <div className={styles.inputGroup}>
        <label>Delivery Charge (%):</label>
        <input
          type="number"
          value={deliveryCharge}
          onChange={handleDeliveryChargeChange}
          min="0"
          max="100"
        />
        <button 
          className={styles.editButton} 
          onClick={handleUpdateDeliveryCharge}
        >
          <FontAwesomeIcon icon={faPencilAlt} /> Edit
        </button>
      </div>
    </div>
  );
}

export default Charges;
