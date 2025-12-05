import React, { useState } from 'react';
import styles from './LoginForm.module.css';
import LoginInput from './LoginInput';
import LoginButton from './LoginButton';
import ForgotPasswordForm from './ForgotPasswordForm';
import ConfirmationForm from './ConfirmationForm';
import ResetForm from './ResetForm';
import { loginUser } from '../../Api/UserApi';  // Import the login API call
import { useNavigate } from 'react-router-dom';  // Import useNavigate for navigation

const LoginForm = ({ onLoginSuccess }) => {
  const [formType, setFormType] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();  // Use navigate for programmatic navigation

  const showLoginForm = () => setFormType('login');
  const showForgotPasswordForm = () => setFormType('forgotPassword');
  const showConfirmationForm = () => setFormType('confirmation');
  const showResetForm = () => setFormType('reset');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);  // Start loading
    setErrorMessage('');  // Clear any previous errors

    const loginDto = { username, password };

    try {
      const response = await loginUser(loginDto);  // Call the login API
      console.log('Login successful:', response);

      // Save user data in localStorage
      localStorage.setItem('user', JSON.stringify(response));

      // Notify the parent component about successful login
      onLoginSuccess();

      // Programmatically navigate to the dashboard after successful login
      navigate('/dashboard');
    } catch (error) {
      setErrorMessage('Invalid username or password. Please try again.');  // Show error message
    } finally {
      setLoading(false);  // Stop loading
    }
  };


  return (
    <div className={styles.loginBackground}>
      <div className={styles.loginContent}>
        <div className={styles.loginCircle}></div>
        <center>
          {formType === 'login' && (
            <form id="login-form" onSubmit={handleLogin}>
              <h2 className={styles.loginHeading}>KBC POS SYSTEM</h2>
              <div className={styles.loginInputGroup}>
                <LoginInput
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}  // Set the username state
                  required
                />
              </div>
              <div className={styles.loginInputGroup}>
                <LoginInput
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}  // Set the password state
                  required
                />
              </div>
              {errorMessage && <p className={styles.errorText}>{errorMessage}</p>}  {/* Show error if exists */}
              <LoginButton label={loading ? "Logging in..." : "Login"} disabled={loading} />
              <hr className={styles.loginFormHr} />
              <a href="#" onClick={showForgotPasswordForm} className={styles.loginFormLink}>Forgot Password?</a>
              <p className={styles.loginFormText}>Don't worry, we got your back.</p>
            </form>
          )}

          {formType === 'forgotPassword' && <ForgotPasswordForm showLoginForm={showLoginForm} />}
          {formType === 'confirmation' && <ConfirmationForm showLoginForm={showLoginForm} />}
          {formType === 'reset' && <ResetForm showLoginForm={showLoginForm} />}
        </center>
      </div>
    </div>
  );
};

export default LoginForm;
