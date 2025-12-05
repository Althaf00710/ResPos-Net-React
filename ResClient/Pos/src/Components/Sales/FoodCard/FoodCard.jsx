import React, { useEffect, useState } from 'react';
import styles from './FoodCard.module.css';
import { getImage } from '../../../Api/FoodItemsApi'; // Import the getImage API function

const FoodCard = ({ id, foodName, price, stock, onAddToCart, imageURL }) => {
  const [imageSrc, setImageSrc] = useState('');

  useEffect(() => {
    const fetchImage = async () => {
      try {
        const imageBlobUrl = await getImage(imageURL); // Use the imageURL directly
        setImageSrc(imageBlobUrl);
      } catch (error) {
        console.error('Error fetching image:', error);
      }
    };

    fetchImage();
  }, [imageURL]); // Depend on imageURL, not id

  return (
    <div 
      className={styles.card} 
      onClick={() => onAddToCart(id, foodName, price)} // Trigger onAddToCart when the card is clicked
    >
      <div className={styles.imageContainer}>
        {imageSrc ? (
          <img src={imageSrc} alt="Food Image" className={styles.foodImage} />
        ) : (
          <div className={styles.placeholderImage}>Loading...</div>
        )}
      </div>
      <div className={styles.content}>
        <h4 className={styles.foodName}>{foodName}</h4>
        <p className={styles.price}>Rs. {price}</p>
        <p className={styles.stock}>Stock: {stock}</p>
      </div>
    </div>
  );
};

export default FoodCard;
