import React from 'react';
import LoginInput from './LoginInput';
import LoginButton from './LoginButton';

const ConfirmationForm = ({ showLoginForm }) => {
  return (
    <form id="confirmation-form">
      <h2>Enter Confirmation Code</h2>
      <div className="input-group">
        <LoginInput type="text" placeholder="Confirmation Code" />
      </div>
      <LoginButton label="Verify Code" />
      <hr />
      <button type="button" className="back-btn" onClick={showLoginForm}>Back to Login</button>
      <p> Remembered Your Password? Let's Go Back. </p>
    </form>
  );
};

export default ConfirmationForm;
