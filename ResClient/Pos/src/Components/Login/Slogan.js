import React, { useEffect, useState } from 'react';
import styles from './LoginForm.module.css'; 

const slogans = ["\"Manage Orders\"", "\"Manage Users\"", "\"Manage Transactions\""];

const Slogan = () => {
  const [currentSlogan, setCurrentSlogan] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentSlogan((prevSlogan) => (prevSlogan + 1) % slogans.length);
    }, 3000); 

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className={styles.loginSlogan}>
      <span className={styles.sloganText}>{slogans[currentSlogan]}</span>
    </div>
  );
};

export default Slogan;
