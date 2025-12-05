import Api from './API';

export const createOrder = async (order) => {
    try {
      const response = await Api.post("/order", order);
      return response.data;
    } catch (error) {
      console.error("Error creating order:", error.response?.data || error.message);
      throw error;
    }
};
  
export const getCustomerOrders = async (customerId) => {
  try {
    const response = await Api.get(`/Order/customer/${customerId}`);
    return response.data; 
  } catch (error) {
    console.error("Error fetching customer orders:", error.response?.data || error.message);
    throw error;
  }
};

