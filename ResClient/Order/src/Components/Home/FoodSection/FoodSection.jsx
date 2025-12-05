import React, { useState, useEffect } from 'react';
import styles from './FoodSection.module.css';
import MenuButton from '../MenuButton/MenuButton';
import food1 from './Assets/food1.jpeg';
import food2 from './Assets/food2.jpg';
import food3 from './Assets/food3.jpg';
import food4 from './Assets/food4.jpg';
import food5 from './Assets/food5.jpg'; 

const foodImages = [food1, food2, food3, food4, food5];

const FoodSection = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % foodImages.length);
    }, 5000); // Change image every 5 seconds

    // Clean up the interval on component unmount
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.foodSection} id="food-section">
      <div className={styles.foodDescription}>
        <h1>Satisfy Your Cravings with <br /><span className={styles.highlight}>Delicious Delicacies</span></h1>
        <p>Indulge in our mouth-watering selection of gourmet dishes, crafted to perfection and served with love. From sizzling steaks to luscious desserts, every bite is a taste of paradise.</p>
        <div className={styles.foodButtons}>
          <MenuButton name="Menu" />  
        </div>
      </div>
      <div className={styles.foodImage}>
        <img id="food-slider" src={foodImages[currentImageIndex]} alt="Delicious Food" />
      </div>
    </div>
  );
};

export default FoodSection;
