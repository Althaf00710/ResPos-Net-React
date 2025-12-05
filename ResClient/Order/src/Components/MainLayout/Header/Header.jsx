import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import styles from './Header.module.css';
import cart from './Assets/cart.png';
import logo from './Assets/logo.png';

const Header = ({ isLoggedIn, Name, onLoginClick, onCustomerClick, onCartClick }) => {
    const navigate = useNavigate();
    const [isSticky, setIsSticky] = useState(false);

    const handleScroll = () => {
        if (window.scrollY > 50) { // Adjust the scroll threshold as needed
            setIsSticky(true);
        } else {
            setIsSticky(false);
        }
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const handleButtonClick = () => {
        if (isLoggedIn) {
            navigate('/customer'); // Navigate to the customer page if logged in
        } else {
            onLoginClick(); // Trigger the login process if not logged in
        }
    };

    return (
        <header className={`${styles.header} ${isSticky ? styles.stickyHeader : ''}`}>
            <img 
                src={logo} 
                className={styles.logoHeader} 
                alt="Hotel Logo" 
            />

            <nav className={styles.navLinks}>
                <NavLink 
                    to="/" 
                    className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeNavLink}` : styles.navLink}
                >
                    Home
                </NavLink>
                <NavLink 
                    to="/menu" 
                    className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeNavLink}` : styles.navLink}
                >
                    Menu
                </NavLink>
                <NavLink 
                    to="/about" 
                    className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeNavLink}` : styles.navLink}
                >
                    About
                </NavLink>
            </nav>

            <div className={styles.loginButtonContainer}>
                {isLoggedIn ? (
                <>
                    <img 
                        src={cart}
                        alt="Cart" 
                        onClick={onCartClick} 
                        className={styles.cartIcon} 
                    />
                    <button 
                        className={styles.loginButton} 
                        onClick={handleButtonClick} // Use the same logic for customer button click
                    >
                        {Name}
                    </button>
                </>
                ) : (
                <button 
                    className={styles.loginButton} 
                    onClick={onLoginClick}
                >
                    Login
                </button>
                )}
            </div>
        </header>
    );
};

export default Header;
