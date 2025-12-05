import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import styles from './Sidebar.module.css';  // Import the CSS Module
import Dashboard from './Assets/dashboard.png';
import User from './Assets/user.png';
import Food from './Assets/food.png';
import Category from './Assets/category.png';
import Order from './Assets/order.png';
import Transaction from './Assets/Transation.png';
import Customers from './Assets/customers.png';
import Reviews from './Assets/reviews.png';
import Logout from './Assets/logout.png';
import About from './Assets/about.png';
import Sales from './Assets/Sales.png';
import Logo from './Assets/Logo.png';
import Summary from './Assets/Summary.png';

const Sidebar = ({ setIsAuthenticated }) => {
  const [isShrink, setIsShrink] = useState(false);
  const [isTransactionOpen, setIsTransactionOpen] = useState(false);
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setIsShrink(!isShrink);
  };

  const toggleTransactionDropdown = () => {
    setIsTransactionOpen(!isTransactionOpen);
  };

  const handleLogout = () => {
    // Clear local storage to remove user data
    localStorage.removeItem('user');  // Or use localStorage.clear() if you want to clear all items
    // Set authentication state to false
    setIsAuthenticated(false);
    // Navigate to login page
    navigate('/login');
  };

  return (
    <div className={`${styles.sidebar} ${isShrink ? styles.shrink : ''}`}>
      {/* Top Section: Toggle and Logo */}
      <div className={styles.toggleContainer}>
        <button className={styles.toggleBtn} onClick={toggleSidebar}>☰</button>
        {!isShrink && <img src={Logo} alt="App Logo" className={styles.appLogo} />}
      </div>

      {/* Header */}
      <div className={styles.sidebarHeader}>
        <h5> </h5>
      </div>

      {/* Main Menu */}
      <div className={styles.sidebarMenu}>
        <NavLink to="/dashboard" className={styles.menuItem} activeClassName={styles.active}>
          <img src={Dashboard} alt="Dashboard" /><span>Dashboard</span>
        </NavLink>
        <NavLink to="/sales" className={styles.menuItem} activeClassName={styles.active}>
          <img src={Sales} alt="Sales" /><span>Sales</span>
        </NavLink>
        <NavLink to="/users" className={styles.menuItem} activeClassName={styles.active}>
          <img src={User} alt="Users" /><span>Users</span>
        </NavLink>
        <NavLink to="/food-items" className={styles.menuItem} activeClassName={styles.active}>
          <img src={Food} alt="Food Items" /><span>Food Items</span>
        </NavLink>
        <NavLink to="/food-categories" className={styles.menuItem} activeClassName={styles.active}>
          <img src={Category} alt="Food Categories" /><span>Food Categories</span>
        </NavLink>
        <NavLink to="/pre-orders" className={styles.menuItem} activeClassName={styles.active}>
          <img src={Order} alt="Pre Orders" /><span>Orders</span>
        </NavLink>
        <NavLink to="/customers" className={styles.menuItem} activeClassName={styles.active}>
          <img src={Customers} alt="Customers" /><span>Customers</span>
        </NavLink>
        <NavLink to="/reviews" className={styles.menuItem} activeClassName={styles.active}>
          <img src={Reviews} alt="Reviews" /><span>Reviews</span>
        </NavLink>

        {/* Transactions with Dropdown */}
        <div className={`${styles.menuItem} ${styles.transactionMenu}`} onClick={toggleTransactionDropdown}>
          <img src={Transaction} alt="Transactions" /><span>Transactions</span>
          <span className={styles.arrowIcon}>
            {isTransactionOpen ? '🞁' : '🞃'}
          </span>
        </div>
        {isTransactionOpen && (
          <div className={styles.dropdownMenu}>
            <NavLink to="/transaction-category" className={styles.dropdownItem} activeClassName={styles.active}>
              Transaction Category
            </NavLink>
            <NavLink to="/other-transactions" className={styles.dropdownItem} activeClassName={styles.active}>
              Other Transactions
            </NavLink>
            <NavLink to="/bank-accounts" className={styles.dropdownItem} activeClassName={styles.active}>
              Bank Accounts
            </NavLink>
            <NavLink to="/add-bank-transaction" className={styles.dropdownItem} activeClassName={styles.active}>
              Add Bank Transaction
            </NavLink>
          </div>
        )}

        <NavLink to="/summary" className={styles.menuItem} activeClassName={styles.active}>
          <img src={Summary} alt="Summary" /><span>Summary</span>
        </NavLink>
        <NavLink to="/about" className={styles.menuItem} activeClassName={styles.active}>
          <img src={About} alt="About" /><span>About</span>
        </NavLink>
      </div>

      {/* Logout Button */}
      <span onClick={handleLogout} className={`${styles.menuItem} ${styles.logout}`}>
        <img src={Logout} alt="Logout" /><span>Logout</span>
      </span>
    </div>
  );
};

export default Sidebar;
