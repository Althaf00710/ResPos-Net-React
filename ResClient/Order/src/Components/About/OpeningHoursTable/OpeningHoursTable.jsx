import React, { useState, useEffect } from 'react';
import styles from './OpeningHoursTable.module.css';
import { fetchDays } from '../../../API/AboutAPI';

const OpeningHoursTable = () => {
  const [openingHours, setOpeningHours] = useState(null);

  useEffect(() => {
    const getOpeningHours = async () => {
      try {
        const data = await fetchDays(); 
        setOpeningHours(data);
      } catch (error) {
        console.error("Failed to fetch opening hours", error);
      }
    };

    getOpeningHours();
  }, []);

  if (!openingHours) {
    return <p>Loading...</p>;
  }

  return (
    <div className={styles.openingHours}>
      <h2>Opening Hours</h2>
      <table>
        <tbody>
          {Object.entries(openingHours).map(([day, hours]) => (
            <tr key={day}>
              <td>{day.charAt(0).toUpperCase() + day.slice(1)}</td>
              <td>{hours}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OpeningHoursTable;
