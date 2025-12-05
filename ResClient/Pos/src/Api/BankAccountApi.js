import Api from "./Api";

export const fetchBankAccounts = async () => {
  try {
    const response = await Api.get("/BankAccount");
    return response.data;
  } catch (error) {
    console.error("Error creating bank account:", error);
    throw error;
  }
};

// Create a new bank account
export const createBankAccount = async (bankAccount) => {
  try {
    const response = await Api.post("/BankAccount", bankAccount);
    return response.data;
  } catch (error) {
    console.error("Error creating bank account:", error);
    throw error;
  }
};

// Delete a bank account by ID
export const deleteBankAccount = async (id) => {
  try {
    const response = await Api.delete(`/bankAccount/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error deleting bank account with ID ${id}:`, error);
    throw error;
  }
};

// Update an existing bank account
export const updateBankAccount = async (id, bankAccount) => {
  try {
    const response = await Api.put(`/bankAccount/${id}`, bankAccount);
    return response.data;
  } catch (error) {
    console.error(`Error updating bank account with ID ${id}:`, error);
    throw error;
  }
};
