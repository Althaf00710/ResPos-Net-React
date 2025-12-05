import Api from "./Api"; 

export const fetchSubCategories = async () => {
  try {
    const response = await Api.get("/subCategory");
    return response.data;
  } catch (error) {
    console.error("Error fetching subcategories:", error);
    throw error;
  }
};

// Fetch a single subcategory by ID
export const fetchSubCategoryById = async (id) => {
  try {
    const response = await Api.get(`/subCategory/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching subcategory with ID ${id}:`, error);
    throw error;
  }
};

// Create a new subcategory
export const createSubCategory = async (subCategory) => {
  try {
    const response = await Api.post("/subCategory", subCategory);
    return response.data;
  } catch (error) {
    console.error("Error creating subcategory:", error);
    throw error;
  }
};

// Update an existing subcategory
export const updateSubCategory = async (id, subCategory) => {
  try {
    const response = await Api.put(`/subCategory/${id}`, subCategory);
    return response.data;
  } catch (error) {
    console.error(`Error updating subcategory with ID ${id}:`, error);
    throw error;
  }
};

// Delete a subcategory
export const deleteSubCategory = async (id) => {
  try {
    await Api.delete(`/SubCategory/${id}`);
  } catch (error) {
    console.error(`Error deleting subcategory with ID ${id}:`, error);
    throw error;
  }
};

// Fetch subcategories by Category ID
export const fetchSubCategoriesByCategoryId = async (categoryId) => {
  try {
    const response = await Api.get(`/SubCategory/ByCategory/${categoryId}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching subcategories for Category ID ${categoryId}:`, error);
    throw error;
  }
};