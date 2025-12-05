import React, { useState, useEffect } from 'react';
import styles from './Summary.module.css';
import DateRangePicker from '../../Components/Common/DateRangePicker/DateRangePicker';
import { getPaymentsByDateRange } from '../../Api/OrderApi';
import { getTransactionBalanceByDateRange } from '../../Api/TransactionApi';
import { getBankTransactionBalanceByDateRange } from '../../Api/BankTransactionApi';
import { getInitialCashBalanceByDate } from '../../Api/InitialCashBalanceApi';

const Summary = () => {
    const [fromDate, setFromDate] = useState(new Date());
    const [toDate, setToDate] = useState(new Date());
    const [totalSales, setTotalSales] = useState(0);
    const [card, setCard] = useState(0);
    const [deposit, setDeposit] = useState(0);
    const [transactionBalance, setTransactionBalance] = useState(0);
    const [initialBalance, setInitialBalance] = useState(0); // To store the initial balance
    const [isDatePickerOpen, setIsDatePickerOpen] = useState(false); // State for opening date picker
    const [bankTransaction, setBankTransaction] = useState(0);

  // UseEffect to fetch data whenever fromDate or toDate changes
  useEffect(() => {
    fetchSummaryData();
  }, [fromDate, toDate]);

  // Fetch summary data for the date range
  const fetchSummaryData = async () => {
    try {
      // Fetch payments data
      try {
        const payments = await getPaymentsByDateRange(fromDate, toDate);
        setCard(payments?.totalCard || 0);
        setDeposit(payments?.totalDeposit || 0);
  
        // Calculate total sales by summing payments
        const total = (payments?.totalCash || 0) + (payments?.totalCard || 0) + (payments?.totalDeposit || 0);
        setTotalSales(total);
      } catch (error) {
        console.error('Error fetching payments data:', error);
        setTotalSales(0);
        setCard(0);
        setDeposit(0);
      }
  
      // Fetch bank transactions
      try {
        const BankTransactions = await getBankTransactionBalanceByDateRange(fromDate, toDate);
        setBankTransaction(BankTransactions || 0); // deposit - withdraw
      } catch (error) {
        console.error('Error fetching bank transactions data:', error);
        setBankTransaction(0);
      }
  
      // Fetch other transactions
      try {
        const balance = await getTransactionBalanceByDateRange(fromDate, toDate);
        setTransactionBalance((balance.totalIncome - balance.totalExpense) || 0);
      } catch (error) {
        console.error('Error fetching transaction balance data:', error);
        setTransactionBalance(0);
      }
  
      // Fetch initial cash balance
      try {
        const initialCashBalance = await getInitialCashBalanceByDate(fromDate);
        setInitialBalance(initialCashBalance || 0);
      } catch (error) {
        console.error('Error fetching initial cash balance:', error);
        setInitialBalance(0);
      }

    } catch (error) {
      console.error('Error fetching summary data:', error);
    }
  };

  // Handle the date range selection
  const handleDateRangeApply = (start, end) => {
    setFromDate(start);
    setToDate(end);
    setIsDatePickerOpen(false); // Close date picker after applying
  };

  return (
    <div className={styles.summaryContainer}>
      <h1>Summary</h1>

      {/* Date Range Selection */}
      <div className={styles.datePicker}>
        <label>Date Range: </label>
        <span
          className={styles.dateDisplay}
          onClick={() => setIsDatePickerOpen(true)}
        >
          {`${fromDate.toLocaleDateString()} - ${toDate.toLocaleDateString()}`}
        </span>
        {isDatePickerOpen && (
          <div className={styles.datePickerModal}>
            <DateRangePicker
              startDate={fromDate}
              endDate={toDate}
              onApply={handleDateRangeApply}
            />
          </div>
        )}
      </div>

      {/* Table for Description, Debit, Credit */}
      <table className={styles.summaryTable}>
        <thead>
          <tr>
            <th>Description</th>
            <th>Debit</th>
            <th>Credit</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Initial Balance</td>
            <td>Rs. {initialBalance.toFixed(2)}</td>
            <td>-</td>
          </tr>
          <tr>
            <td>Sales</td>
            <td>Rs. {totalSales.toFixed(2)}</td>
            <td>-</td>
          </tr>
          <tr>
            <td>Card Payment</td>
            <td>-</td>
            <td>Rs. {card.toFixed(2)}</td>
          </tr>
          <tr>
            <td>Deposit Payment</td>
            <td>-</td>
            <td>Rs. {deposit.toFixed(2)}</td>
          </tr>
          <tr>
            <td>Other Transactions</td>
            <td>{transactionBalance > 0 ? `Rs. ${Math.abs(transactionBalance).toFixed(2)}` : '-'}</td>
            <td>{transactionBalance <= 0 ? `Rs. ${Math.abs(transactionBalance).toFixed(2)}` : '-'}</td>
          </tr>
          <tr>
            <td>Bank Transactions</td>
            <td>{bankTransaction <= 0 ? `Rs. ${Math.abs(bankTransaction).toFixed(2)}` : '-'}</td>
            <td>{bankTransaction > 0 ? `Rs. ${Math.abs(bankTransaction).toFixed(2)}` : '-'}</td>
          </tr>
          <tr>
            <td>Cash in Hand</td>
            <td></td>
            <td>Rs. {(initialBalance + totalSales - card - deposit + transactionBalance - bankTransaction).toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Summary;
