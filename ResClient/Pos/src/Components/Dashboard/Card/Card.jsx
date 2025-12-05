import React from 'react';
import styles from './Card.module.css';
import totalSalesIcon from '../Assets/totalSales.png';  
import totalOrdersIcon from '../Assets/totalOrders.png';
import totalExpenseIcon from '../Assets/totalExpense.png';
import customerReviewsIcon from '../Assets/customerReviews.png';
import { NavLink } from 'react-router-dom';

const images = {
    totalSales: totalSalesIcon,
    totalOrders: totalOrdersIcon,
    totalExpense: totalExpenseIcon,
    customerReviews: customerReviewsIcon,
};

const Card = ({ id, title, amount, buttonText, buttonLink }) => {
    return (
        <div className={styles.cardContainer}>
            <div className={styles.card} id={id}>
                <div className={styles.glassmorphism}>
                    <h2>{title}</h2>
                    <p className={styles.amount}>{amount}</p>
                </div>
            </div>
            {buttonText && buttonLink && (
                <NavLink to={buttonLink} className={styles.link} id={`${id}Btn`}>
                    <img src={images[id]} alt={buttonText} />
                    {buttonText}
                </NavLink>
            )}
        </div>
    );
};

export default Card;
