import React from 'react';
import LoginForm from '../../Components/Login/LoginForm';
import Slogan from '../../Components/Login/Slogan'; 
import styles from './Login.module.css'; 

const Login = ({ onLoginSuccess }) => {  
  return (
    <div className={styles.loginContainer}>
      <Slogan />
      <LoginForm onLoginSuccess={onLoginSuccess} />  
    </div>
  );
};

export default Login;
