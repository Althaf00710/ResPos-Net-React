import React, { useState, useEffect } from 'react';
import styles from './AddressSection.module.css';
import marker from './marker.png';
import { fetchGeneral } from '../../../API/AboutAPI';

const AddressSection = () => {
  const [address, setAddress] = useState('');

  useEffect(() => {
    const loadAddress = async () => {
      try {
        const data = await fetchGeneral();
        setAddress(data.address); 
      } catch (error) {
        console.error("Error fetching address:", error);
      }
    };

    loadAddress();
  }, []);

  return (
    <div className={styles.addressSection}>
      <img src={marker} alt="Marker Icon" />
      <p>{address}</p>
    </div>
  );
};

export default AddressSection;
