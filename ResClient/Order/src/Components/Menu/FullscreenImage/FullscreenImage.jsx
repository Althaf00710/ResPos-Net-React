import React from 'react';
import styles from './FullscreenImage.module.css';

const FullscreenImage = () => {
  return (
    <div className={styles.fullscreenImage}>
      <div className={styles.overlayContent}>
        <h1>Our Menus</h1>
        <p>Indulge in our exquisite culinary offerings, where every dish is crafted with the <span>finest ingredients</span> to tantalize your taste buds. From savory appetizers to decadent desserts, our menu promises a memorable dining experience.</p>
      </div>
    </div>
  );
};

export default FullscreenImage;
