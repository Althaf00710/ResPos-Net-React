import React from 'react';
import styles from './Search.module.css';  

const Search = ({ value, onChange }) => {
  return (
    <input
      type="text"
      placeholder="Search..."
      value={value}
      onChange={onChange}
      className={styles.searchInput}  
    />
  );
};

export default Search;
