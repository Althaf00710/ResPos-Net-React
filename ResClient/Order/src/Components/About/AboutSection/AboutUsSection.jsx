import React from 'react';
import AboutUsText from '../AboutUsText/AboutUsText';
import ImageCarousel from '../ImageCarousel/ImageCarousel';
import InfoCards from '../InfoCards/InfoCards';
import styles from './AboutUsSection.module.css';

const AboutUsSection = () => {
  return (
    <div className={styles.aboutUsSection}>
      <AboutUsText />
      {/* <ImageCarousel /> */}
      <InfoCards />
    </div>
  );
};

export default AboutUsSection;
