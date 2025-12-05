import React from 'react';
import styles from './BackgroundWrapper.module.css'

const BackgroundWrapper = ({ children }) => {
  return (
    <div className={styles.backgroundWrapper}>
      <div className={styles.lines}>
        <div className={styles.line}></div>
        <div className={styles.line}></div>
        <div className={styles.line}></div>
      </div>
      <div className={styles.content}>
        {children} {/* Render child content */}
      </div>
    </div>
  );
};

export default BackgroundWrapper;
