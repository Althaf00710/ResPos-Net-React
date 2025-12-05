import Api from "./Api"; 

// Fetch all categories
export const fetchCategories = async () => {
  try {
    const response = await Api.get("/Category");
    return response.data;
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }
};

// Fetch a single category by ID
export const fetchCategoryById = async (id) => {
  try {
    const response = await Api.get(`/Category/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching category with ID ${id}:`, error);
    throw error;
  }
};

// Fetch all categories with subcategories and food items
export const fetchCategoriesWithDetails = async () => {
  try {
    const response = await Api.get("/Category/hierarchy");
    return response.data;
  } catch (error) {
    console.error("Error fetching categories with details:", error);
    throw error;
  }
};

// Create a new category
export const createCategory = async (category) => {
  try {
    const response = await Api.post("/Category", category);
    return response.data;
  } catch (error) {
    console.error("Error creating category:", error);
    throw error;
  }
};

// Update an existing category
export const updateCategory = async (id, category) => {
  try {
    const response = await Api.put(`/Category/${id}`, category);
    return response.data;
  } catch (error) {
    console.error(`Error updating category with ID ${id}:`, error);
    throw error;
  }
};

// Delete a category
export const deleteCategory = async (id) => {
  try {
    await Api.delete(`/Category/${id}`);
  } catch (error) {
    console.error(`Error deleting category with ID ${id}:`, error);
    throw error;
  }
};
