import React, { useState, useEffect } from 'react';
import CategoryItem from '../../Components/FoodCategories/CategoryItem';
import styles from './FoodCategories.module.css';
import { fetchCategories, createCategory, deleteCategory, updateCategory } from '../../Api/CategoryApi';
import { createSubCategory, updateSubCategory, deleteSubCategory } from '../../Api/SubCategoryApi';  
import Search from '../../Components/Common/Search/Search';
import AddButton from '../../Components/Common/AddButton/AddButton';
import CategoryModal from '../../Components/FoodCategories/CategoryModal';
import DeleteConfirmation from '../../Components/Common/DeleteConfirmation/DeleteConfirmation';
import Swal from 'sweetalert2';

const FoodCategories = () => {
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    const fetchedCategories = await fetchCategories();
    setCategories(fetchedCategories);
  };

  const toggleSubcategories = (categoryId) => {
    setCategories(categories.map(category =>
      category.id === categoryId ? { ...category, showSubcategories: !category.showSubcategories } : category
    ));
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleAddClick = () => {
    setEditingCategory(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (category) => {
    setEditingCategory(category);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingCategory(null);
  };

  const handleFormSubmit = async (categoryName) => {
    try {
      if (editingCategory) {
        // Handle edit logic
        const updatedCategory = { ...editingCategory, name: categoryName };
        const savedCategory = await updateCategory(editingCategory.id, updatedCategory);
        
        // Update the state with the modified category
        setCategories(categories.map(category => 
          category.id === savedCategory.id ? savedCategory : category
        ));
      } else {
        const newCategory = { name: categoryName };
        const createdCategory = await createCategory(newCategory);
        setCategories([...categories, createdCategory]);
      }
      handleModalClose();
    } catch (error) {
      console.error('Failed to save category:', error);
    }
  };

  const handleAddSubcategory = async (categoryId, subcategoryName) => {
    try {
      const newSubCategory = await createSubCategory({ name: subcategoryName, categoryId });
      setCategories(categories.map(category => 
        category.id === categoryId ? 
          { ...category, subCategories: [...category.subCategories, newSubCategory] } : 
          category
      ));
    } catch (error) {
      console.error('Failed to add subcategory:', error);
    }
  };

  const handleEditSubcategory = async (categoryId, subcategoryId, subcategoryName) => {
    try {
      const updatedSubCategory = await updateSubCategory(subcategoryId, { name: subcategoryName });
      setCategories(categories.map(category =>
        category.id === categoryId
          ? {
              ...category,
              subCategories: category.subCategories.map(sub =>
                sub.id === updatedSubCategory.id ? updatedSubCategory : sub
              )
            }
          : category
      ));
    } catch (error) {
      console.error('Failed to update subcategory:', error);
    }
  };

  const handleDeleteSubcategory = async (categoryId, subcategoryId) => {
    DeleteConfirmation({
      title: "Delete Subcategory?",
      text: "This action will permanently delete the subcategory.",
      confirmAction: async () => {
        try {
          await deleteSubCategory(subcategoryId);
          setCategories(categories.map(category =>
            category.id === categoryId
              ? {
                  ...category,
                  subCategories: category.subCategories.filter(sub => sub.id !== subcategoryId)
                }
              : category
          ));
        } catch (error) {
          Swal.fire({
            title: "Error!",
            text: "There was an error deleting the subcategory.",
            icon: "error"
          });
          console.error('Failed to delete subcategory:', error);
        }
      },
      itemType: "Subcategory"
    })();
  };

  const handleDeleteClick = (categoryId) => {
    DeleteConfirmation({
      title: "Delete Category?",
      text: "This action will permanently delete the category.",
      confirmAction: async () => {
        try {
          await deleteCategory(categoryId);
          setCategories(categories.filter(category => category.id !== categoryId));
        } catch (error) {
          Swal.fire({
            title: "Error!",
            text: "There was an error deleting the category.",
            icon: "error"
          });
          console.error('Failed to delete category:', error);
        }
      },
      itemType: "Category"
    })();
  };

  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={styles.foodCategoriesContainer}>
      <header className={styles.foodCategoriesHeader}>
        <h1>Food Categories</h1>
        <div className={styles.actions}>
          <AddButton onClick={handleAddClick} />
          <Search value={searchTerm} onChange={handleSearchChange} />
        </div>
      </header>
      <div className={styles.foodCategoriesList}>
        {filteredCategories.map(category => (
          <CategoryItem
            key={category.id}
            category={category}
            onToggleSubcategories={() => toggleSubcategories(category.id)}
            onEdit={() => handleEditClick(category)}
            onDelete={() => handleDeleteClick(category.id)}
            onAddSubcategory={handleAddSubcategory}
            onEditSubcategory={handleEditSubcategory}
            onDeleteSubcategory={handleDeleteSubcategory}  // Pass the delete subcategory function
          />
        ))}
      </div>
      {isModalOpen && (
        <CategoryModal 
          onClose={handleModalClose}
          onSubmit={handleFormSubmit}
          category={editingCategory}
        />
      )}
    </div>
  );
};

export default FoodCategories;
