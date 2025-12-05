import React from 'react';
import styles from './LoginInput.module.css'

const LoginInput = ({ type, placeholder, value, onChange }) => {
  return (
    <input  
      type={type} 
      placeholder={placeholder} 
      value={value} 
      onChange={onChange} 
      required 
      className={styles.LoginInput}
    />
  );
};

export default LoginInput;
