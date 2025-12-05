import Api from "./Api"; 

export const getBankTransactionsByDateRange = async (fromDate, toDate) => {
  try {
    const response = await Api.get('/BankTransaction', {
      params: {
        fromDate: fromDate.toISOString().split('T')[0], 
        toDate: toDate.toISOString().split('T')[0],
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching bank transactions by date range:', error);
    throw error;
  }
};

export const getBankTransactionBalanceByDateRange = async (fromDate, toDate) => {
  try {
    const response = await Api.get('/BankTransaction/balanceByDate', {
      params: {
        fromDate: fromDate.toISOString().split('T')[0], 
        toDate: toDate.toISOString().split('T')[0],
      },
    });
    return response.data; 
  } catch (error) {
    console.error('Error fetching transaction balance:', error);
    throw error; 
  }
};

// Create a new bank transaction
export const createBankTransaction = async (bankTransaction) => {
  try {
    const response = await Api.post("/BankTransaction", bankTransaction);
    return response.data;
  } catch (error) {
    console.error("Error creating bank transaction:", error);
    throw error;
  }
};

// Update an existing bank transaction
export const updateBankTransaction = async (id, bankTransaction) => {
  try {
    const response = await Api.put(`/BankTransaction/${id}`, bankTransaction);
    return response.data;
  } catch (error) {
    console.error(`Error updating bank transaction with ID ${id}:`, error);
    throw error;
  }
};

// Delete a bank transaction
export const deleteBankTransaction = async (id) => {
  try {
    await Api.delete(`/BankTransaction/${id}`);
  } catch (error) {
    console.error(`Error deleting bank transaction with ID ${id}:`, error);
    throw error;
  }
};
