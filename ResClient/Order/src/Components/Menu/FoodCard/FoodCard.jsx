import React, { useEffect, useState } from 'react';
import styles from './FoodCard.module.css';
import { getImage } from '../../../API/FoodItemAPI';
import minus from './minus.png';
import plus from './plus.png';

const FoodCard = ({ id, foodName, description, price, onAddToCart, imageURL }) => {
    const [imageSrc, setImageSrc] = useState('');
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        const fetchImage = async () => {
            try {
                const imageBlobUrl = await getImage(imageURL); 
                setImageSrc(imageBlobUrl);
            } catch (error) {
                console.error('Error fetching image:', error);
            }
        };

        fetchImage();
    }, [imageURL]); // Depend on imageURL, not id 

    const onIncreaseQuantity = () => {
        setQuantity(prevQuantity => prevQuantity + 1);
    };

    const onDecreaseQuantity = () => {
        setQuantity(prevQuantity => (prevQuantity > 1 ? prevQuantity - 1 : 1));
    };

    return (
        <div className={styles.card}>
            <div className={styles.imageContainer}>
                {imageSrc ? (
                    <img src={imageSrc} alt="Food Image" className={styles.foodImage} />
                ) : (
                    <div className={styles.placeholderImage}>Loading...</div>
                )}
            </div>
            <div className={styles.content}>
                <h2 className={styles.foodName}>{foodName}</h2>
                <p className={styles.foodDescription}>{description}</p>
                <div className={styles.quantityCart}>
                    <p className={styles.price}>Rs. {price}</p>
                    <button onClick={onDecreaseQuantity} className={styles.minus}>
                        <img src={minus} alt="Decrease Quantity" />
                    </button>
                    <input 
                        type="number" 
                        value={quantity} 
                        onChange={(e) => setQuantity(quantity)} // Ensure quantity is correctly set
                        className={styles.quantity} 
                    />
                    <button onClick={onIncreaseQuantity} className={styles.plus}>
                        <img src={plus} alt="Increase Quantity" />
                    </button>
                    <button className={styles.addToCart} onClick={() => onAddToCart(id, foodName, price, quantity)}>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FoodCard;
