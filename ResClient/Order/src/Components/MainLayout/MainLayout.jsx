import React, { useState, useEffect } from 'react';
import Header from './Header/Header';
import MainCartPanel from './Cart/MainCartPanel';
import Modal from './Login/Modal/Modal';
import Login from './Login/Login/Login';
import RegisterForm from './Login/Register/Register';
import styles from './MainLayout.module.css'; 

const MainLayout = ({ children }) => {
  const [isModalOpen, setModalOpen] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [customerId, setCustomerId] = useState(null); // Add customerId to the state
  const [isPanelOpen, setPanelOpen] = useState(false); // State for cart panel visibility

  // Check if user is logged in by checking localStorage on component mount
  useEffect(() => {
    const storedUserName = localStorage.getItem('userName');
    const storedCustomerId = localStorage.getItem('customerId');
    
    if (storedUserName && storedCustomerId) {
      setUserName(storedUserName);
      setCustomerId(storedCustomerId); // Retrieve the customerId from localStorage
      setIsLoggedIn(true);
    }
  }, []);

  const handleLoginClick = () => {
    setIsRegister(false);
    setModalOpen(true);
  };

  const handleRegisterClick = () => {
    setIsRegister(true);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  // Update to store customerId and userName
  const handleLoginSuccess = (name, id) => {
    setIsLoggedIn(true);
    setUserName(name);
    setCustomerId(id); // Store customerId
    setModalOpen(false);

    // Save the login state (userName and customerId) to localStorage
    localStorage.setItem('userName', name);
    localStorage.setItem('customerId', id); // Store customerId
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName('');
    setCustomerId(null);
    localStorage.removeItem('userName');
    localStorage.removeItem('customerId'); // Remove customerId from localStorage
  };

  const togglePanel = () => {
    setPanelOpen(!isPanelOpen); // Toggle the cart panel visibility
  };

  return (
    <div className={styles.mainLayout}> {/* Use the class from the CSS module */}
      <Header
        isLoggedIn={isLoggedIn}
        Name={userName}
        onLoginClick={handleLoginClick}
        onLogoutClick={handleLogout}  // Add a logout option
        onCustomerClick={() => console.log('Customer button clicked')}
        onCartClick={togglePanel} // Pass the togglePanel function to Header
      />

      <MainCartPanel isPanelOpen={isPanelOpen} togglePanel={togglePanel} /> {/* Pass isPanelOpen and togglePanel to MainPanel */}

      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        {isRegister ? (
          <RegisterForm onShowLogin={handleLoginClick} />
        ) : (
          <Login onShowRegister={handleRegisterClick} onLoginSuccess={handleLoginSuccess} />
        )}
      </Modal>

      <main className={styles.mainContent}> {/* Use the class from the CSS module */}
        {children}
      </main>
    </div>
  );
};

export default MainLayout;
