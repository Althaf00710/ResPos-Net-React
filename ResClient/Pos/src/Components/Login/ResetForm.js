import React from 'react';
import LoginInput from './LoginInput';
import LoginButton from './LoginButton';

const ResetForm = ({ showLoginForm }) => {
  return (
    <form id="reset-form">
      <h2>Reset Password</h2>
      <div className="input-group">
        <LoginInput type="password" placeholder="New Password" />
      </div>
      <div className="input-group">
        <LoginInput type="password" placeholder="Confirm Password" />
      </div>
      <LoginButton label="Reset Password" />
      <hr />
      <button type="button" className="back-btn" onClick={showLoginForm}>Back to Login</button>
      <p> Remembered Your Password? Let's Go Back. </p>
    </form>
  );
};

export default ResetForm;
