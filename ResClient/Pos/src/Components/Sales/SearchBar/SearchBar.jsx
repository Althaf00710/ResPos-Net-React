import React from 'react';
import styles from './SearchBar.module.css';
import searchIcon from './search.png';
import categoryIcon from './cuisine.png';

const SearchBar = ({ onSearchChange, onCategoryChange, categories }) => {
  return (
    <div className={styles.searchContainer}>
      <form action="" method="POST" className={styles.searchBarWrapper}>
        <img src={searchIcon} className={styles.searchIcon} alt="Search Icon" />
        <input
          type="text"
          name="search"
          className={styles.searchBar}
          placeholder="Search for a dish..."
          id="searchBar"
          onChange={onSearchChange}
        />
      </form>
      <div className={styles.searchDropdownWrapper}>
        <img src={categoryIcon} className={styles.searchIcon} alt="Category Icon" />
        <select
          className={styles.cuisineDropdown}
          name="cuisine"
          id="cuisineFilter"
          onChange={onCategoryChange}
        >
          <option value="All">All Categories</option>
          {categories.map(category => (
            <option key={category.id} value={category.id}>{category.name}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default SearchBar;
