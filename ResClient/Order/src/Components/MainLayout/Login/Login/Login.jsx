import React, { useState } from 'react';
import styles from './AuthForm.module.css'; // Import the shared CSS module
import { sendOtp, verifyOtp } from '../../../../API/CustomerAPI';

const Login = ({ onShowRegister, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Handle OTP sending
  const handleSendOtp = async () => {
    try {
      const response = await sendOtp(email);
      setOtpSent(true);
      setErrorMessage(''); // Clear error message
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Error sending OTP.');
    }
  };

  // Handle OTP verification and login
  const handleLoginSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await verifyOtp(email, otp);
      onLoginSuccess(response.customerName, response.customerId); // Call the login success handler and pass customerName
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Error verifying OTP.');
    }
  };

  return (
    <form id="loginForm" className={styles.authForm} onSubmit={handleLoginSubmit}>
      <h2>Login</h2>
      <div className={styles.inputContainer}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={otpSent}
          className={styles.authInput}
        />
        <button type="button" onClick={handleSendOtp} disabled={otpSent} className={styles.emailButton}>
          Send OTP
        </button>
      </div>
      <div className={styles.inputContainer}>
      <input
        type="number"
        name="otp"
        placeholder="Enter OTP"
        required
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        className={styles.authInput}
      />
      </div>
      <input type="submit" value="Login" className={styles.redButton} />

      {errorMessage && <p className={styles.errorMessage}>{errorMessage}</p>}
      <hr className={styles.divider} />
      <p>Don't Have an Account!? Let's Create One.</p>
      <button type="button" onClick={onShowRegister} className={styles.blueButton}>
        Register
      </button>
    </form>
  );
};

export default Login;
