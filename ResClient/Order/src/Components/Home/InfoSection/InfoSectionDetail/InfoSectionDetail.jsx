import React from 'react';
import styles from './InfoSectionDetail.module.css';

const InfoSectionDetail = ({ imgSrc, altText, description }) => {
  return (
    <div className={styles.infoItem}>
      <img src={imgSrc} alt={altText} />
      <p>{description}</p>
    </div>
  );
};

export default InfoSectionDetail;
