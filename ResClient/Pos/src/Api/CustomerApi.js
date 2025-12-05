import Api from "./Api"; 

// Fetch all customers
export const fetchCustomers = async () => {
  try {
    const response = await Api.get("/customer");
    return response.data;
  } catch (error) {
    console.error("Error fetching customers:", error);
    throw error;
  }
};

// Fetch a single customer by ID
export const fetchCustomerById = async (id) => {
  try {
    const response = await Api.get(`/customer/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching customer with ID ${id}:`, error);
    throw error;
  }
};

// Create a new customer
export const createCustomer = async (customer) => {
  try {
    const response = await Api.post("/Customer/Register", customer);
    return response.data;
  } catch (error) {
    console.error("Error creating customer:", error);
    throw error;
  }
};

// Update an existing customer
export const updateCustomer = async (id, customer) => {
  try {
    const response = await Api.put(`/customer/${id}`, customer);
    return response.data;
  } catch (error) {
    console.error(`Error updating customer with ID ${id}:`, error);
    throw error;
  }
};

// Delete a customer
export const deleteCustomer = async (id) => {
  try {
    await Api.delete(`/customer/${id}`);
  } catch (error) {
    console.error(`Error deleting customer with ID ${id}:`, error);
    throw error;
  }
};

// Fetch all customers and Order History
export const fetchCustomersOrders = async () => {
  try {
    const response = await Api.get("/Customer/Orders");
    return response.data;
  } catch (error) {
    console.error("Error fetching customers:", error);
    throw error;
  }
};