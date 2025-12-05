import React from 'react';
import InfoSectionDetail from './InfoSectionDetail/InfoSectionDetail';
import styles from './InfoSection.module.css';
import icon1 from './Assets/icon1.png';
import icon2 from './Assets/icon2.png';
import icon3 from './Assets/icon3.png';
import icon4 from './Assets/icon4.png';


const infoItems = [
  { imgSrc: icon1, altText: "Icon 1", description: "Best Restaurant in Jaffna" },
  { imgSrc: icon2, altText: "Icon 2", description: "Aesthetic Ambience" },
  { imgSrc: icon3, altText: "Icon 3", description: "Everything is freshly made" },
  { imgSrc: icon4, altText: "Icon 4", description: "Worldwide Cuisine" }
];

const InfoSection = () => {
  return (
    <div className={styles.infoSection}>
      {infoItems.map((item, index) => (
        <InfoSectionDetail 
          key={index}
          imgSrc={item.imgSrc}
          altText={item.altText}
          description={item.description}
        />
      ))}
    </div>
  );
};

export default InfoSection;
