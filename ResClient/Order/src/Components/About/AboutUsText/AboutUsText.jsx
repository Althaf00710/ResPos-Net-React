import React from 'react';
import styles from './AboutUsText.module.css';

const AboutUsText = () => {
  return (
    <div className={styles.aboutUsText}>
      <h1>Our Story</h1>
      <h2>Everything You Want to Know</h2>
      <p>
      Welcome to our restaurant, renowned for our signature BBQ Chicken. 
      For the past 10 years, 
      we've been delighting our community with mouth-watering dishes prepared with the highest quality ingredients. 
      Whether you're joining us for a casual meal or a special celebration, 
      we are committed to making your experience unforgettable.
      </p>
      <p>
        Whether you are here for a casual meal or a special occasion, we strive to make your visit memorable. Our team is dedicated to providing outstanding service and a warm atmosphere where you can enjoy your time with friends and family.
      </p>
    </div>
  );
};

export default AboutUsText;
