import React, { useState, useEffect } from 'react';
import TransactionCategoryModal from '../../../Components/Transactions/TransactionCategory/TransactionCatAdd';
import { fetchAllCategories, createCategory, updateCategory, removeCategory } from '../../../Api/TransactionCategoryApi';
import AddButton from '../../../Components/Common/AddButton/AddButton';
import DeleteButton from '../../../Components/Common/DeleteButton/DeleteButton';
import DeleteConfirmation from '../../../Components/Common/DeleteConfirmation/DeleteConfirmation';
import EditButton from '../../../Components/Common/EditButton/EditButton';
import Search from '../../../Components/Common/Search/Search';
import Dropdown from '../../../Components/Common/Dropdown/Dropdown';
import styles from './TransactionCategory.module.css';

const TransactionCategory = () => {
  const [categories, setCategories] = useState([]);
  const [filteredCategories, setFilteredCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [transactionTypeFilter, setTransactionTypeFilter] = useState(''); // State for dropdown filter
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    filterCategories();
  }, [searchQuery, transactionTypeFilter, categories]);

  const loadCategories = async () => {
    try {
      const data = await fetchAllCategories();
      setCategories(data);
      setFilteredCategories(data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const filterCategories = () => {
    let filtered = categories;

    if (searchQuery) {
      filtered = filtered.filter(category =>
        category.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (transactionTypeFilter) {
      filtered = filtered.filter(
        category => category.transactionType.toString() === transactionTypeFilter
      );
    }

    setFilteredCategories(filtered);
  };

  const handleAddClick = () => {
    setEditData(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (category) => {
    if (category && category.transactionCategoryId) {  // Use the correct property
      setEditData(category);  
      setIsModalOpen(true);
    } else {
      console.error("Invalid category ID.");
    }
  };
  

  const handleDeleteClick = (id) => {
    const confirmDelete = DeleteConfirmation({
      title: "Delete Category?",
      text: "Are you sure you want to delete this category?",
      confirmAction: async () => {
        try {
          await removeCategory(id);  // Ensure `id` is passed correctly
          loadCategories();  // Reload the categories after deletion
        } catch (error) {
          console.error("Error deleting category:", error);
        }
      },
      itemType: "Category"
    });
  
    // Call the confirmation function to display the SweetAlert
    confirmDelete();
  };
  

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleModalSubmit = async (formData) => {
    try {
      if (editData) {
        await updateCategory(editData.transactionCategoryId, formData);
      } else {
        await createCategory(formData);
      }
      loadCategories();
      setIsModalOpen(false);
    } catch (error) {
      console.error("Error saving category:", error);
    }
  };

  const getTransactionTypeLabel = (type) => {
    if (type === 0) {
      return <span className={styles.income}>Income</span>;
    } else if (type === 1) {
      return <span className={styles.expense}>Expense</span>;
    }
    return 'Unknown';
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <AddButton onClick={handleAddClick} />
        <Search value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        <Dropdown
          label="Filter by Type"
          options={[
            { id: '', name: 'All' },
            { id: '0', name: 'Income' },
            { id: '1', name: 'Expense' }
          ]}
          value={transactionTypeFilter}
          onChange={(e) => setTransactionTypeFilter(e.target.value)}
        />
      </div>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Transaction Type</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
            {filteredCategories.map((category) => (
                <tr key={category.transactionCategoryId}>  {/* Use transactionCategoryId */}
                <td>{category.name}</td>
                <td>{getTransactionTypeLabel(category.transactionType)}</td>
                <td>{category.description || ''}</td>
                <td className={styles.actions}>
                    <EditButton onClick={() => handleEditClick(category)} />
                    <DeleteButton onClick={() => handleDeleteClick(category.transactionCategoryId)} /> 
                </td>
                </tr>
            ))}
            </tbody>
        </table>
      <TransactionCategoryModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSubmit={handleModalSubmit}
        existingData={editData}
      />
    </div>
  );
};

export default TransactionCategory;
