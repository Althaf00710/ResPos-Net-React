import React from 'react';
import styles from './LoginButton.module.css'

const LoginButton = ({ label, disabled }) => {
  return (
    <button type="submit" disabled={disabled} className={styles.LoginButton}>
      {label}
    </button>
  );
};

export default LoginButton;
