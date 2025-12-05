import React, { useState, useMemo } from 'react';
import SubcategoryItem from './SubcategoryItem';
import EditButton from '../Common/EditButton/EditButton';
import DeleteButton from '../Common/DeleteButton/DeleteButton';
import AddButton from '../Common/AddButton/AddButton';
import Search from '../Common/Search/Search';
import ArrowButton from '../Common/ArrowButton/ArrowButton';
import CategoryModal from './CategoryModal';
import styles from './CategoryItem.module.css';

const CategoryItem = ({ category, onToggleSubcategories, onEdit, onDelete, onAddSubcategory, onEditSubcategory, onDeleteSubcategory }) => {
  const [searchSubTerm, setSearchSubTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSubcategory, setEditingSubcategory] = useState(null);

  const handleSubSearchChange = (e) => {
    setSearchSubTerm(e.target.value);
  };

  const filteredSubcategories = useMemo(() => {
    if (!Array.isArray(category.subCategories)) return [];
    const searchTerm = searchSubTerm.toLowerCase();
    return category.subCategories.filter(subcategory =>
      subcategory.name.toLowerCase().includes(searchTerm)
    );
  }, [searchSubTerm, category.subCategories]);

  const handleAddClick = () => {
    setEditingSubcategory(null);
    setIsModalOpen(true);
  };

  const handleEditSubcategoryClick = (subcategory) => {
    setEditingSubcategory(subcategory);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleFormSubmit = (subcategoryName) => {
    if (editingSubcategory) {
      onEditSubcategory(category.id, editingSubcategory.id, subcategoryName);
    } else {
      onAddSubcategory(category.id, subcategoryName);
    }
    handleModalClose();
  };

  return (
    <div className={styles.categoryItem}>
      <div className={styles.categoryHeader}>
        <div className={styles.categoryHeaderLeft}>
          <ArrowButton
            isRotated={category.showSubcategories}
            onClick={onToggleSubcategories}
          />
          <span className={styles.categoryName}>{category.name}</span>
        </div>
        <div className={styles.categoryHeaderRight}>
          <AddButton onClick={handleAddClick} />
          <EditButton onClick={onEdit} />
          <DeleteButton onClick={onDelete} />
        </div>
      </div>
      {category.showSubcategories && (
        <div className={styles.subcategoryList}>
          <Search value={searchSubTerm} onChange={handleSubSearchChange} />
          {filteredSubcategories.length > 0 ? (
            filteredSubcategories.map(subcategory => (
              <SubcategoryItem
                key={subcategory.id}
                subcategory={subcategory}
                onEdit={() => handleEditSubcategoryClick(subcategory)}
                onDelete={() => onDeleteSubcategory(category.id, subcategory.id)} // Pass categoryId and subcategoryId
              />
            ))
          ) : (
            <p>No subcategories found.</p>
          )}
        </div>
      )}
      {isModalOpen && (
        <CategoryModal 
          onClose={handleModalClose}
          onSubmit={handleFormSubmit}
          category={editingSubcategory || { name: '' }} // Use editingSubcategory if available, else empty
          isSubcategory={true}  // Indicate that this is a subcategory
        />
      )}
    </div>
  );
};

export default CategoryItem;
