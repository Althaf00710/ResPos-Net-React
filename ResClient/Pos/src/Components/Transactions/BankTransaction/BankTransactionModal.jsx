import React, { useState, useEffect } from 'react';
import styles from './BankTransactionModal.module.css';
import Dropdown from '../../Common/Dropdown/Dropdown'; 

const BankTransactionModal = ({ isOpen, onClose, onSubmit, bankAccounts }) => {
    const [transactionDate, setTransactionDate] = useState('');
    const [amount, setAmount] = useState('');
    const [transactionType, setTransactionType] = useState('Deposit');
    const [bankAccountId, setBankAccountId] = useState('');
    const [description, setDescription] = useState('');
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (isOpen) {
            const today = new Date().toISOString().split('T')[0];
            setTransactionDate(today);
            setAmount('');
            setTransactionType('Deposit');
            setBankAccountId('');
            setDescription('');
            setErrors({});
        }
    }, [isOpen]);

    const validateForm = () => {
        let validationErrors = {};
        if (!amount || amount <= 0) validationErrors.amount = 'Amount should be greater than 0';
        if (!bankAccountId) validationErrors.bankAccountId = 'Please select a bank account';
        return validationErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validateForm();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setIsSubmitting(true);
        const transactionData = {
            transactionDate,
            amount: parseFloat(amount),
            transactionType,
            bankAccountId: parseInt(bankAccountId),
            description,
        };

        try {
            await onSubmit(transactionData);
            setIsSubmitting(false);
            onClose(); // Close modal after successful submission
        } catch (error) {
            console.error("Error submitting transaction", error);
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className={styles.btm_modalOverlay}>
            <div className={styles.btm_modalContent}>
                <h2>Add Bank Transaction</h2>
                <form onSubmit={handleSubmit}>
                    <div className={styles.btm_formGroup}>
                        <label htmlFor="transactionDate" className={styles.btm_label}>Transaction Date:</label>
                        <input
                            type="date"
                            id="transactionDate"
                            value={transactionDate}
                            onChange={(e) => setTransactionDate(e.target.value)}
                            readOnly
                            required
                        />
                    </div>

                    <div className={styles.btm_inlineGroup}>
                        <div className={styles.btm_inlineField}>
                            <label htmlFor="amount" className={styles.btm_label}>Amount:</label>
                            <input
                                type="number"
                                id="amount"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                step="0.01"
                                min="0"
                                placeholder="Enter amount"
                                required
                                className={errors.amount ? styles.btm_inputError : ''}
                            />
                            {errors.amount && <p className={styles.btm_errorText}>{errors.amount}</p>}
                        </div>

                        <div className={styles.btm_inlineField}>
                            <label htmlFor="transactionType" className={styles.btm_label}>Transaction Type:</label>
                            <select
                                id="transactionType"
                                value={transactionType}
                                onChange={(e) => setTransactionType(e.target.value)}
                                required
                                className={styles.btm_select}
                            >
                                <option value="Deposit">Deposit</option>
                                <option value="Withdrawal">Withdrawal</option>
                            </select>
                        </div>
                    </div>

                    <div className={styles.btm_formGroup}>
                        <Dropdown
                            label="Bank Account"
                            options={bankAccounts.map(account => ({
                                id: account.id,
                                name: `${account.bankName} - ${account.accountNumber}`,
                            }))}
                            value={bankAccountId}
                            onChange={(e) => setBankAccountId(e.target.value)}
                            required
                            className={errors.bankAccountId ? styles.btm_inputError : ''}
                        />
                        {errors.bankAccountId && <p className={styles.btm_errorText}>{errors.bankAccountId}</p>}
                    </div>

                    <div className={styles.btm_formGroup}>
                        <label htmlFor="description" className={styles.btm_label}>Description:</label>
                        <textarea
                            id="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            maxLength={500}
                            placeholder="Enter a note (optional)"
                            className={styles.btm_textarea}
                        />
                    </div>

                    <div className={styles.btm_modalActions}>
                        <button type="submit" className={styles.btm_submitButton} disabled={isSubmitting}>
                            {isSubmitting ? 'Saving...' : 'Save'}
                        </button>
                        <button type="button" className={styles.btm_cancelButton} onClick={onClose} disabled={isSubmitting}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BankTransactionModal;
