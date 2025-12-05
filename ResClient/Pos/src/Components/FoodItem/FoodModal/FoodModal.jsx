import React from 'react';
import styles from './FoodModal.module.css';

const FoodModal = ({ isOpen, onClose, onSubmit, formValues, onChange, categories, subcategories, onCategoryChange, onSubcategoryChange, onFileChange }) => {
  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      onFileChange(e);  // Pass the file back to the parent component
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(e);
  };

  return (
    <div className={styles.foodModal__modal}>
      <div className={styles.foodModal__modalContent}>
        <span className={styles.foodModal__close} onClick={onClose}>&times;</span>
        <h2>{formValues.foodId ? 'Edit Food' : 'Add New Food'}</h2>
        <form onSubmit={handleSubmit} className={styles.foodModal__form}>
          <table className={styles.foodModal__table}>
            <tbody>
              <tr>
                <td colSpan="2">
                  <label htmlFor="foodName">Name:</label>
                  <input 
                    type="text" 
                    id="foodName" 
                    name="name" 
                    value={formValues.name} 
                    onChange={onChange} 
                    className={styles.foodModal__input}
                    placeholder="Enter food name"
                    required 
                  />
                </td>
              </tr>
              <tr>
                <td colSpan="2">
                  <label htmlFor="foodDescription">Description:</label>
                  <textarea 
                    id="foodDescription" 
                    name="description" 
                    value={formValues.description} 
                    onChange={onChange} 
                    className={styles.foodModal__textarea}
                    placeholder="Enter food description"
                    required 
                  />
                </td>
              </tr>
              <tr>
                <td>
                  <label htmlFor="foodCategory">Category:</label>
                  <select 
                    id="foodCategory" 
                    name="categoryId" 
                    value={formValues.categoryId} 
                    onChange={onCategoryChange} 
                    className={styles.foodModal__select}
                    required
                  >
                    <option value="">Select Category</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </td>
                <td>
                  <label htmlFor="foodSubcategory">Subcategory:</label>
                  <select 
                    id="foodSubcategory" 
                    name="foodSubCategoriesId" 
                    value={formValues.foodSubCategoriesId} 
                    onChange={onSubcategoryChange} 
                    className={styles.foodModal__select}
                    required
                  >
                    <option value="">Select Subcategory</option>
                    {subcategories.map(subcat => (
                      <option key={subcat.id} value={subcat.id}>{subcat.name}</option>
                    ))}
                  </select>
                </td>
              </tr>
              <tr>
                <td>
                  <label htmlFor="foodPrice">Price:</label>
                  <input 
                    type="number" 
                    id="foodPrice" 
                    name="price" 
                    value={formValues.price} 
                    onChange={onChange} 
                    step="0.01" 
                    className={styles.foodModal__input}
                    placeholder="Enter food price"
                    required 
                  />
                </td>
                <td>
                  <label htmlFor="foodQuantity">Quantity:</label>
                  <input 
                    type="number" 
                    id="foodQuantity" 
                    name="quantity" 
                    value={formValues.quantity} 
                    onChange={onChange} 
                    className={styles.foodModal__input}
                    placeholder="Enter food quantity"
                    required 
                  />
                </td>
              </tr>
              <tr>
                <td colSpan="2">
                  <label htmlFor="foodImage">Image:</label>
                  <input 
                    type="file" 
                    id="foodImage" 
                    name="image" 
                    onChange={handleFileChange} 
                    className={styles.foodModal__input} 
                    accept="image/*"  /* Ensure only images can be selected */
                  />
                </td>
              </tr>
            </tbody>
          </table>
          <button type="submit" className={styles.foodModal__button}>
            {formValues.foodId ? 'Update Food' : 'Add Food'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default FoodModal;
