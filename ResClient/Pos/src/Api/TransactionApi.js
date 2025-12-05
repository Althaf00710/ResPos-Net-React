import Api from "./Api"; 

// Get transactions by date range
export const getTransactionsByDateRange = async (fromDate, toDate) => {
  try {
    const formattedFromDate = fromDate.toISOString().slice(0, 10);  // Convert to 'YYYY-MM-DD'
    const formattedToDate = toDate.toISOString().slice(0, 10);      // Convert to 'YYYY-MM-DD'

    const response = await Api.get('/Transaction/byDate', {
      params: {
        fromDate: formattedFromDate,
        toDate: formattedToDate,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching transactions by date range:', error);
    throw error;
  }
};


// Create a new transaction
export const createTransaction = async (transaction) => {
  try {
    const response = await Api.post("/transaction", transaction);
    return response.data;
  } catch (error) {
    console.error("Error creating transaction:", error);
    throw error;
  }
};

// Update an existing transaction
export const updateTransaction = async (id, transaction) => {
  try {
    const response = await Api.put(`/transaction/${id}`, transaction);
    return response.data;
  } catch (error) {
    console.error(`Error updating transaction with ID ${id}:`, error);
    throw error;
  }
};

// Delete a transaction
export const deleteTransaction = async (id) => {
  try {
    await Api.delete(`/transaction/${id}`);
  } catch (error) {
    console.error(`Error deleting transaction with ID ${id}:`, error);
    throw error;
  }
};

export const getTransactionBalanceByDateRange = async (fromDate, toDate) => {
  try {
      const response = await Api.get('/Transaction/balanceByDate', {
          params: {
              fromDate,
              toDate
          }
      });
      return response.data;  // Will return the balance (Income - Expense)
  } catch (error) {
      console.error('Error fetching transaction balance:', error);
      throw error;
  }
};

export const todayExpense = async () => {
  try {
    const response = await Api.get(`/Transaction/today-expense-total`);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};