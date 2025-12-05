import Api from './API.js';

export const registerCustomer = async (customer) => {
    try {
      const response = await Api.post("/Customer/Register", customer);
      return response.data;
    } catch (error) {
      console.error("Error creating customer:", error.response?.data || error.message);
      throw error;
    }
};

export const sendOtp = async (email) => {
  try {
    const response = await Api.post('/Customer/SendOtp', { email });
    return response.data;
  } catch (error) {
    console.error("Error sending OTP:", error.response?.data || error.message);
    throw error;
  }
};

export const verifyOtp = async (email, otp) => {
  try {
    const response = await Api.post('/Customer/VerifyOtp', { email, otp });
    return response.data;
  } catch (error) {
    console.error("Error verifying OTP:", error.response?.data || error.message);
    throw error;
  }
};

export const getCustomerAccountDetails = async (customerId) => {
  try {
      const response = await Api.get(`/Customer/Account/${customerId}`);
      return response.data;
  } catch (error) {
      console.error('Error fetching customer account details:', error.response?.data || error.message);
      throw error;
  }
};

export const getCustomerAddresses = async (customerId) => {
  try {
    const response = await Api.get(`/CustomerAddress/${customerId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching customer addresses:', error);
    throw error;
  }
};

export const createCustomerAddress = async (addressData) => {
  try {
    const response = await Api.post('/CustomerAddress', addressData);
    return response.data;
  } catch (error) {
    console.error('Error creating customer address:', error);
    throw error;
  }
};

export const getCustomerAddress = async (id) => {
  try {
    const response = await Api.get(`/CustomerAddress/address/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching customer address:', error);
    throw error;
  }
};

export const updateCustomerAddress = async (id, addressData) => {
  try {
    const response = await Api.put(`/CustomerAddress/${id}`, addressData);
    return response.data;
  } catch (error) {
    console.error('Error updating customer address:', error);
    throw error;
  }
};

export const updateCustomerWeb = async (id, Data) => {
  try {
    const response = await Api.put(`/Customer/${id}`, Data);
    return response.data;
  } catch (error) {
    console.error('Error updating customer:', error);
    throw error;
  }
};

export const CreateCustomerAddress = async (addressData) => {
  try {
    const response = await Api.post(`/CustomerAddress/`, addressData);
    return response.data;
  } catch (error) {
    console.error('Error ustomer address:', error);
    throw error;
  }
};