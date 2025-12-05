import React, { useState, useEffect } from 'react';
import styles from './FullscreenVideo.module.css';
import video from './video.mp4';
import MenuButton from '../MenuButton/MenuButton';
const messages = [
  { title: "Savor the Flavor", subtitle: "Delicious meals crafted with care" },
  { title: "Order Online", subtitle: "Your favorite dishes delivered to your door" },
  { title: "Fast Delivery", subtitle: "Get your food fresh and on time" },
  { title: "Healthy Choices", subtitle: "Nutritious options for every palate" },
  { title: "Exclusive Offers", subtitle: "Special discounts every weekend" }
];

const FullscreenVideo = () => {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessageIndex((prevIndex) => (prevIndex + 1) % messages.length);
    }, 6000); // Change text every 6 seconds

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, []);
  return (
    <div className={styles.fullscreenVideo}>
      <video autoPlay muted loop>
        <source src={video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className={styles.overlayText} id="overlay-text">
        <h1>{messages[currentMessageIndex].title}</h1>
        <p>{messages[currentMessageIndex].subtitle}</p>
        <MenuButton name="Order Online"/>
      </div>
    </div>
  );
};

export default FullscreenVideo;
