import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import styles from './ImageCarousel.module.css';

import img1 from './Assets/carousel1.jpg';
import img2 from './Assets/carousel2.jpg';
import img3 from './Assets/carousel3.jpg';

const ImageCarousel = () => {
  return (
    <div className={styles.imageCarousel}>
      <Carousel showThumbs={false} infiniteLoop autoPlay>
        <div>
          <img src={img1} alt="Restaurant Image 1" />
        </div>
        <div>
          <img src={img2} alt="Restaurant Image 2" />
        </div>
        <div>
          <img src={img3} alt="Restaurant Image 3" />
        </div>
      </Carousel>
    </div>
  );
};

export default ImageCarousel;
