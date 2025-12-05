import React, { useState } from 'react';
import { registerCustomer } from '../../../../API/CustomerAPI';
import styles from './AuthForm.module.css'; 


const Register = ({ onShowLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Reset error message
      setErrorMessage('');

      // Call the API to register the customer
      const response = await registerCustomer({
        name,
        email,
        phoneNumber,
      });

      // If registration is successful, show the login form
      onShowLogin();
    } catch (error) {
      // Extract the message from error.response.data
      const message = error.response?.data?.message || 'An error occurred during registration.';
      // Set the error message to display to the user
      console.log(message);
      setErrorMessage(message);
    }
  };

  return (
    <form id="registerForm" className={styles.authForm} onSubmit={handleSubmit}>
      <h2>Register</h2>

      <input 
        type="text" 
        placeholder="Name" 
        name="name" 
        required 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
        className={styles.authInput} 
      />

      <input 
        type="email" 
        placeholder="Email" 
        name="email" 
        id="email" 
        required 
        value={email} 
        onChange={(e) => setEmail(e.target.value)} 
        className={styles.authInput} 
      />

      <input 
          type="tel" 
          placeholder="Phone Number" 
          name="phoneNumber" 
          id="phoneNumber" 
          maxLength={10} 
          minLength={10}
          required 
          value={phoneNumber} 
          onChange={(e) => {
              const value = e.target.value.replace(/[^0-9]/g, ''); // Keep only digits
              if (value.length <= 10) {
                  setPhoneNumber(value);
              }
          }} 
          className={styles.authInput} 
      />

      {/* Display error message */}
      {errorMessage && <p className={styles.errorMessage}>{errorMessage}</p>}


      <input type="submit" value="Register" className={styles.redButton} />
      <hr className={styles.divider} />

      <p>Already have an account? Login here.</p>
      <button type="button" onClick={onShowLogin} className={styles.blueButton}>
        Login
      </button>
    </form>
  );
};

export default Register;
