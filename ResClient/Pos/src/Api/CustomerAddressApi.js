import Api from "./Api"; 

// Fetch all customer addresses
export const fetchCustomerAddresses = async () => {
  try {
    const response = await Api.get("/customerAddress");
    return response.data;
  } catch (error) {
    console.error("Error fetching customer addresses:", error);
    throw error;
  }
};

// Fetch a single customer address by ID
export const fetchCustomerAddressById = async (id) => {
  try {
    const response = await Api.get(`/customerAddress/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching customer address with ID ${id}:`, error);
    throw error;
  }
};

// Create a new customer address
export const createCustomerAddress = async (customerAddress) => {
  try {
    const response = await Api.post("/customerAddress", customerAddress);
    return response.data;
  } catch (error) {
    console.error("Error creating customer address:", error);
    throw error;
  }
};

// Update an existing customer address
export const updateCustomerAddress = async (id, customerAddress) => {
  try {
    const response = await Api.put(`/customerAddress/${id}`, customerAddress);
    return response.data;
  } catch (error) {
    console.error(`Error updating customer address with ID ${id}:`, error);
    throw error;
  }
};

// Delete a customer address
export const deleteCustomerAddress = async (id) => {
  try {
    await Api.delete(`/customerAddress/${id}`);
  } catch (error) {
    console.error(`Error deleting customer address with ID ${id}:`, error);
    throw error;
  }
};
