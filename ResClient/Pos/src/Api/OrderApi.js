import Api from "./Api";

// Fetch all orders
export const fetchOrders = async (fromDate, toDate) => {
  try {
    const response = await Api.get("/order", {
      params: {
          fromDate,
          toDate
      }
  });
    return response.data;
  } catch (error) {
    console.error("Error fetching orders:", error.response?.data || error.message);
    throw error;
  }
};

// Fetch a single order by ID
export const fetchOrderById = async (id) => {
  try {
    const response = await Api.get(`/order/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching order with ID ${id}:`, error.response?.data || error.message);
    throw error;
  }
};

// Create a new order
export const createOrder = async (order) => {
  try {
    const response = await Api.post("/order", order);
    return response.data;
  } catch (error) {
    console.error("Error creating order:", error.response?.data || error.message);
    throw error;
  }
};

// Update an existing order
export const updateOrder = async (id, order) => {
  try {
    const response = await Api.put(`/order/${id}`, order);
    return response.data;
  } catch (error) {
    console.error(`Error updating order with ID ${id}:`, error.response?.data || error.message);
    throw error;
  }
};

export const updateOrderStatus = async (id, status) => {
  try {
    const response = await Api.patch(`/Order/updateStatus/${id}`, status, {
      headers: {
        'Content-Type': 'application/json', 
      },
    });
    return response.data;
  } catch (error) {
    console.error(`Error updating order status for order ID ${id}:`, error.response?.data || error.message);
    throw error;
  }
};

// Delete an order
export const deleteOrder = async (id) => {
  try {
    await Api.delete(`/order/${id}`);
  } catch (error) {
    console.error(`Error deleting order with ID ${id}:`, error.response?.data || error.message);
    throw error;
  }
};

export const getOrdersTakenToday = async () => {
  try {
      const response = await Api.get('/Order/ordersToday');
      return response.data;
  } catch (error) {
      console.error('Error fetching today\'s orders:', error);
      throw error;
  }
};

export const getPaymentsByDateRange = async (fromDate, toDate) => {
  try {
      const response = await Api.get('/Order/TotalPayments', {
          params: {
              fromDate,
              toDate
          }
      });
      return response.data;  
  } catch (error) {
      console.error('Error fetching payments by date range:', error);
      throw error;
  }
};

export const totalSales = async () => {
  try {
    const response = await Api.get('/Order/today-done-total');
    return response.data;
  } catch (error) {
    console.error(error);
  }
}

export const getTop5FoodsToday = async () => {
  try {
      const response = await Api.get('/order/top-5-foods-today');
      return response.data;
  } catch (error) {
      console.error('Error fetching top 5 foods:', error);
      throw error;  // Rethrow the error so the caller can handle it
  }
};

export const getTotalByOrderTypeToday = async () => {
  try {
      const response = await Api.get('order/orders-total-by-type');
      return response.data;
  } catch (error) {
      console.error('Error fetching total by order type:', error);
      throw error;  // Rethrow the error so the caller can handle it
  }
};

export const getNotDoneToday = async () => {
  try {
      const response = await Api.get('order/orders-today-not-done');
      return response.data;
  } catch (error) {
      console.error('Error fetching total by order type:', error);
      throw error;  // Rethrow the error so the caller can handle it
  }
};

