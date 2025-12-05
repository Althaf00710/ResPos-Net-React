import React, { useState , useEffect } from 'react';
import styles from './BankAccounts.module.css'
import AddButton from "../../../Components/Common/AddButton/AddButton";
import { createBankAccount , fetchBankAccounts } from '../../../Api/BankAccountApi';
import BankAccountModal from '../../../Components/Transactions/BankAccounts/BankAccountsModal';

function BankAccounts() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [bankAccounts, setBankAccounts] = useState([]);
  
    useEffect(() => {
      loadBankAccounts();
    }, []);
  
    const loadBankAccounts = async () => {
      try {
        const data = await fetchBankAccounts();  // Fetch all bank accounts from the API
        setBankAccounts(data);
      } catch (error) {
        console.error("Error loading bank accounts", error);
      }
    };
  
    const handleAddClick = () => {
      setIsModalOpen(true);
    };
  
    const handleModalClose = () => {
      setIsModalOpen(false);
    };
  
    const handleModalSubmit = async (formData) => {
      try {
        await createBankAccount(formData);  // API call to submit the form data
        console.log("Bank account added successfully");
        setIsModalOpen(false);
        loadBankAccounts();  // Reload the bank accounts after adding a new one
      } catch (error) {
        console.error("Error adding bank account", error);
      }
    };
  
    return (
      <div className={styles.container}>
        <h1>Bank Accounts</h1>
        <AddButton onClick={handleAddClick} />  {/* Button to open the modal */}
        
        <table className={styles.bankAccountsTable}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Bank Name</th>
              <th>Account Number</th>
            </tr>
          </thead>
          <tbody>
            {bankAccounts.length > 0 ? (
              bankAccounts.map((account) => (
                <tr key={account.id}>
                  <td>{account.id}</td>
                  <td>{account.bankName}</td>
                  <td>{account.accountNumber}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3">No bank accounts found</td>
              </tr>
            )}
          </tbody>
        </table>
  
        <BankAccountModal
          isOpen={isModalOpen}
          onClose={handleModalClose}
          onSubmit={handleModalSubmit}
        />
      </div>
    );
  }

export default BankAccounts;