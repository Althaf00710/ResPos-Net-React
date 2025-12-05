import React, { useState, useEffect } from 'react';
import TransactionModal from '../../../Components/Transactions/OtherTransaction/TransactionModal';
import { createTransaction, getTransactionsByDateRange } from '../../../Api/TransactionApi';
import { fetchAllCategories } from '../../../Api/TransactionCategoryApi';
import AddButton from '../../../Components/Common/AddButton/AddButton';
import Dropdown from '../../../Components/Common/Dropdown/Dropdown';
import DateRangePicker from '../../../Components/Common/DateRangePicker/DateRangePicker';  
import styles from './OtherTransaction.module.css';

const OtherTransaction = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);  // State to show/hide the date picker modal
  const [categories, setCategories] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [fromDate, setFromDate] = useState(new Date());  // Default to today's date
  const [toDate, setToDate] = useState(new Date());      // Default to today's date
  const [selectedCategory, setSelectedCategory] = useState('');
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);

  useEffect(() => {
    loadCategories();
    fetchTransactions();
  }, [fromDate, toDate, selectedCategory]);

  const loadCategories = async () => {
    try {
      const data = await fetchAllCategories();
      setCategories(data);
    } catch (error) {
      console.error("Error loading categories:", error);
    }
  };

  const fetchTransactions = async () => {
    try {
      const data = await getTransactionsByDateRange(fromDate, toDate);
      
      if (selectedCategory) {
        const filtered = data.filter(transaction => 
          transaction.transactionCategoryName === selectedCategory
        );
        setTransactions(filtered);
        calculateTotals(filtered);  // Calculate totals for the filtered data
      } else {
        setTransactions(data);
        calculateTotals(data);  // Calculate totals for all transactions
      }
    } catch (error) {
      if (error.response && error.response.status === 404) {
        setTransactions([]);  // If 404 error, show nothing in the table
        setTotalIncome(0);
        setTotalExpense(0);
      } else {
        console.error("Error fetching transactions:", error);
      }
    }
  };

  const calculateTotals = (transactions) => {
    let income = 0;
    let expense = 0;

    transactions.forEach(transaction => {
      if (transaction.transactionType === 'Income') {
        income += transaction.amount;
      } else if (transaction.transactionType === 'Expense') {
        expense += transaction.amount;
      }
    });

    setTotalIncome(income);
    setTotalExpense(expense);
  };

  const handleAddClick = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleTransactionSubmit = async (formData) => {
    try {
      await createTransaction(formData);
      console.log("Transaction added successfully");
      setIsModalOpen(false);
      fetchTransactions();  // Refresh the transaction list after adding
    } catch (error) {
      console.error("Error creating transaction:", error);
    }
  };

  const handleDatePickerOpen = () => {
    setIsDatePickerOpen(true);  // Open the date picker modal
  };

  const handleDateRangeApply = (start, end) => {
    setFromDate(start);
    setToDate(end);
    setIsDatePickerOpen(false);  // Close the date picker after selecting
  };

  return (
    <div className={styles.container}>
      <h1>Transactions</h1>

      <div className={styles.filters}>
        <AddButton onClick={handleAddClick} />
        <div className={styles.dateFilters}>
          <label>Selected Range: </label>
          <span className={styles.dateDisplay} onClick={handleDatePickerOpen}>
            {`${fromDate.toLocaleDateString()} - ${toDate.toLocaleDateString()}`}
          </span>
        </div>
        <Dropdown
          label="Category"
          options={[
            { id: '', name: 'All' },
            ...categories.map(cat => ({ id: cat.name, name: cat.name })),
          ]}
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}  // Set selectedCategory as a string
        />
      </div>

      <table className={styles.transactionTable}>
        <thead>
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Added by</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(transaction => (
            <tr key={transaction.id}>
              <td>{new Date(transaction.date).toLocaleDateString()}</td>
              <td>{transaction.transactionCategoryName}</td>
              <td>{transaction.userName}</td>
              <td className={transaction.transactionType === 'Income' ? styles.income : styles.expense}>
                {transaction.transactionType}
              </td>
              <td>{(transaction.amount).toFixed(2)}</td>
              <td>{transaction.description || 'N/A'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Display total income and total expense */}
      <div className={styles.totalsContainer}>
        <p className={styles.totalIncome}>Total Income: Rs. {totalIncome.toFixed(2)}</p>
        <p className={styles.totalExpense}>Total Expense: Rs. {totalExpense.toFixed(2)}</p>
      </div>

      <TransactionModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSubmit={handleTransactionSubmit}
        categories={categories}  // Pass category data to the modal
      />

      {isDatePickerOpen && (
        <div className={styles.datePickerModal}>
          <DateRangePicker
            startDate={fromDate}
            endDate={toDate}
            onApply={handleDateRangeApply}  // Apply the selected range
          />
        </div>
      )}
    </div>
  );
};

export default OtherTransaction;
