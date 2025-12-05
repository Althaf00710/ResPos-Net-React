import React from 'react';
import LoginInput from './LoginInput';
import LoginButton from './LoginButton';
import styles from './LoginForm.module.css'

const ForgotPasswordForm = ({ showLoginForm }) => {
  return (
    <form id="forgot-password-form">
      <h2>Forgot Password</h2>
      <div className={styles.inputgroup}>
        <LoginInput type="email" placeholder="Enter your email" />
      </div>
      <LoginButton label="Send Confirmation Code" />
      <hr />
      <button type="button" className="back-btn" onClick={showLoginForm}>Back to Login</button>
      <p> Remembered Your Password? Let's Go Back. </p>
    </form>
  );
};

export default ForgotPasswordForm;
