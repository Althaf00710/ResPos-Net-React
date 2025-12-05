import React from 'react';
import styles from './FullscreenImage.module.css';
import aboutBg from './about-bg.jpg'; // Import your background image

const FullscreenImage = () => {
  return (
    <div className={styles.fullscreenImage} style={{ backgroundImage: `url(${aboutBg})` }}>
      <div className={styles.overlayContent}>
        <h1>About Us</h1>
        <p>Discover Our Story and Experience the Best Dining in Town</p>
      </div>
    </div>
  );
};

export default FullscreenImage;
