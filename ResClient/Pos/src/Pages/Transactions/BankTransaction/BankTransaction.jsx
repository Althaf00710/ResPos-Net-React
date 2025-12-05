import React, { useState, useEffect } from 'react';
import styles from './BankTransaction.module.css';
import BankTransactionModal from '../../../Components/Transactions/BankTransaction/BankTransactionModal';
import { createBankTransaction, getBankTransactionsByDateRange } from '../../../Api/BankTransactionApi';
import { fetchBankAccounts } from '../../../Api/BankAccountApi';
import AddButton from '../../../Components/Common/AddButton/AddButton';
import Dropdown from '../../../Components/Common/Dropdown/Dropdown';
import DateRangePicker from '../../../Components/Common/DateRangePicker/DateRangePicker';

function BankTransaction() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [bankTransactions, setBankTransactions] = useState([]);
  const [bankAccounts, setBankAccounts] = useState([]);
  const [fromDate, setFromDate] = useState(new Date());  // Default to today's date
  const [toDate, setToDate] = useState(new Date());      // Default to today's date
  const [totalCredit, setTotalCredit] = useState(0);
  const [totalDebit, setTotalDebit] = useState(0);
  const [selectedBankAccount, setSelectedBankAccount] = useState('');  // Bank account filter

  useEffect(() => {
    loadBankAccounts();
  }, []);

  useEffect(() => {
    fetchBankTransactions();
  }, [fromDate, toDate, selectedBankAccount]);

  const loadBankAccounts = async () => {
    try {
      const accounts = await fetchBankAccounts();
      setBankAccounts(accounts);
    } catch (error) {
      console.error('Error loading bank accounts:', error);
    }
  };

  const fetchBankTransactions = async () => {
    try {
      const transactions = await getBankTransactionsByDateRange(fromDate, toDate);
      // Filter transactions by selected bank account if any
      const filteredTransactions = selectedBankAccount
        ? transactions.filter(tx => tx.bankAccountId === parseInt(selectedBankAccount))
        : transactions;

      setBankTransactions(filteredTransactions);
      calculateTotals(filteredTransactions);

      // Automatically set the selected bank account based on the first transaction
      if (filteredTransactions.length > 0 && !selectedBankAccount) {
        const firstTransaction = filteredTransactions[0];
        setSelectedBankAccount(firstTransaction.bankAccountId.toString());
      }
    } catch (error) {
      console.error('Error fetching bank transactions:', error);
    }
  };

  const calculateTotals = (transactions) => {
    let credit = 0;
    let debit = 0;

    transactions.forEach((transaction) => {
      if (transaction.transactionType === 'Deposit') {
        credit += transaction.amount;
      } else if (transaction.transactionType === 'Withdrawal') {
        debit += transaction.amount;
      }
    });

    setTotalCredit(credit);
    setTotalDebit(debit);
  };

  const handleAddClick = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleModalSubmit = async (formData) => {
    try {
      await createBankTransaction(formData);
      console.log('Transaction added successfully');
      setIsModalOpen(false);
      fetchBankTransactions();  // Refresh the transaction list after adding
    } catch (error) {
      console.error('Error creating transaction:', error);
    }
  };

  const handleDateRangeApply = (start, end) => {
    setFromDate(start);
    setToDate(end);
    setIsDatePickerOpen(false);  // Close the date picker after selecting
  };

  return (
    <div className={styles.container}>
      <h1>Bank Transactions</h1>

      <div className={styles.filters}>
        <AddButton onClick={handleAddClick} />

        <div className={styles.dateFilters}>
          <label>Selected Range: </label>
          <span className={styles.dateDisplay} onClick={() => setIsDatePickerOpen(true)}>
            {`${fromDate.toLocaleDateString()} - ${toDate.toLocaleDateString()}`}
          </span>
        </div>

        {/* Bank Account Dropdown for filtering */}
        <Dropdown
          label="Bank Account"
          options={[
            { id: '', name: 'All Accounts' },  // Default option for all accounts
            ...bankAccounts.map(acc => ({
              id: acc.id,
              name: `${acc.bankName} - ${acc.accountNumber}`
            }))
          ]}
          value={selectedBankAccount}
          onChange={(e) => setSelectedBankAccount(e.target.value)}  // Update the selected bank account
        />
      </div>

      <table className={styles.transactionTable}>
        <thead>
          <tr>
            <th>Date</th>
            <th>Credit (Deposit)</th>
            <th>Debit (Withdrawal)</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {bankTransactions.map((transaction) => (
            <tr key={transaction.bankTransactionId}>
              <td>
                {new Date(transaction.transactionDate).toLocaleDateString()} - {`Bank: ${transaction.bankName} - ${transaction.accountNumber}`}
              </td>
              <td>
                {transaction.transactionType === 'Deposit'
                  ? `Rs. ${transaction.amount.toFixed(2)}`
                  : ''}
              </td>
              <td>
                {transaction.transactionType === 'Withdrawal'
                  ? `Rs. ${transaction.amount.toFixed(2)}`
                  : ''}
              </td>
              <td>{transaction.description || ''}</td>
            </tr>
          ))}

          {/* Empty Row */}
          <tr className={styles.emptyRow}>
            <td colSpan="4"></td>
          </tr>

          {/* Show the total balance as the last row */}
          <tr className={styles.balanceRow}>
            <td></td>
            <td>Rs. {totalCredit.toFixed(2)}</td>
            <td>Rs. {totalDebit.toFixed(2)}</td>
          </tr>
          <tr>
            <td></td>
            {totalCredit > totalDebit ? (
              <>
                <td>{(totalCredit - totalDebit).toFixed(2)}</td>
                <td></td>
              </>
            ) : (
              <>
                <td></td>
                <td>{(totalDebit - totalCredit).toFixed(2)}</td>
              </>
            )}
          </tr>
        </tbody>
      </table>

      {/* Modal for adding a bank transaction */}
      <BankTransactionModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSubmit={handleModalSubmit}
        bankAccounts={bankAccounts}  // Pass the available bank accounts to the modal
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
}

export default BankTransaction;
