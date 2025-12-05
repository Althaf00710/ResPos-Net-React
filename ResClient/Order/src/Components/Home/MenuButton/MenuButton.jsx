import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './MenuButton.module.css';
import menuIcon from './menu.png';

const MenuButton = ({name}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/menu');
  };

  return (
    <button className={styles.menuButton} onClick={handleClick}>
      <img src={menuIcon} alt="Menu Icon" />
      {name}
    </button>
  );
};

export default MenuButton;
