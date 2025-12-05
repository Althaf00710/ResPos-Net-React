import React from 'react';
import styles from './InfoCards.module.css';
import card1 from './Assets/1.jpeg';
import card2 from './Assets/2.jpeg';
import card3 from './Assets/3.jpg';

const InfoCards = () => {
  return (
    <div className={styles.infoCards}>
      <div className={styles.card}>
        <img src={card1} alt="Quality Ingredients" />
        <h3>Quality Ingredients</h3>
        <p>We believe that great food starts with great ingredients. We source the freshest and finest quality produce to create dishes that are both delicious and nutritious.</p>
      </div>
      <div className={styles.card}>
        <img src={card2} alt="Culinary Expertise" />
        <h3>Culinary Expertise</h3>
        <p>Our chefs are masters of their craft, blending traditional techniques with modern innovation to bring you an unforgettable dining experience.</p>
      </div>
      <div className={styles.card}>
        <img src={card3} alt="Exceptional Service" />
        <h3>Exceptional Service</h3>
        <p>From the moment you walk in, our staff is dedicated to making your visit exceptional. We pride ourselves on attentive, friendly service.</p>
      </div>
    </div>
  );
};

export default InfoCards;
