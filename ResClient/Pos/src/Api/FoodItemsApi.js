import Api from "./Api";

export const fetchFoodItems = async () => {
  try {
    const response = await Api.get("/foodItem");
    return response.data;
  } catch (error) {
    console.error("Error fetching food items:", error);
    throw error;
  }
};

export const getImage = async (imageUrl) => {
  try {
    const response = await Api.get(`/foodItem/get-image`, {
      params: { imageUrl },
      responseType: 'blob',  
    });
    return URL.createObjectURL(response.data); 
  } catch (error) {
    console.error("Error fetching image:", error);
    throw error;
  }
};

export const fetchFoodItemById = async (id) => {
  try {
    const response = await Api.get(`/foodItem/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching food item with ID ${id}:`, error);
    throw error;
  }
};

// Create a new food item
export const createFoodItem = async (foodItem) => {
  try {
    const formData = new FormData();
    formData.append('Name', foodItem.name);
    formData.append('Description', foodItem.description);
    formData.append('Price', foodItem.price);
    formData.append('Quantity', foodItem.quantity);
    formData.append('SubcategoryId', foodItem.foodSubCategoriesId);

    if (foodItem.image) {
      formData.append('Image', foodItem.image);
    }

    const response = await Api.post('/foodItem/create', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',  // Ensure multipart/form-data for file upload
      },
    });
    
    return response.data;
  } catch (error) {
    console.error('Error creating food item:', error);
    throw error;
  }
};

// Update an existing food item
export const updateFoodItem = async (id, foodItem) => {
  try {
    const formData = new FormData();
    formData.append('Id', foodItem.foodId);  // Ensure the ID is sent
    formData.append('Name', foodItem.name);
    formData.append('Description', foodItem.description);
    formData.append('Price', foodItem.price);
    formData.append('Quantity', foodItem.quantity);
    formData.append('SubcategoryId', foodItem.foodSubCategoriesId);

    if (foodItem.image) {
      formData.append('Image', foodItem.image);
    }

    const response = await Api.put(`/foodItem/edit/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',  // Ensure multipart/form-data for file upload
      },
    });

    return response.data;
  } catch (error) {
    console.error(`Error updating food item with ID ${id}:`, error);
    throw error;
  }
};

// Delete a food item
export const deleteFoodItem = async (id) => {
  try {
    await Api.delete(`/foodItem/${id}`);
  } catch (error) {
    console.error(`Error deleting food item with ID ${id}:`, error);
    throw error;
  }
};

// Toggle Status
export const toggleStatus = async (id) => {
  try {
    await Api.put(`/foodItem/toggle-status/${id}`);
  } catch (error) {
    console.error('Error toggling status:', error);
    throw error;
  }
};
