import Api from './API.js';

export const fetchCategoriesWithDetails = async () => {
  try {
    const response = await Api.get("/Category/hierarchy");
    return response.data;
  } catch (error) {
    console.error("Error fetching categories with details:", error);
    throw error;
  }
};