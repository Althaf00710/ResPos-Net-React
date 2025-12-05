import Api from "./Api";

export const fetchAllCategories = async () => {
    try {
      const response = await Api.get("/TransactionCategory");
      return response.data;
    } catch (error) {
      console.error("Error :", error);
      throw error;
    }
};

export const createCategory = async (CategoryDto) => {
    try {
      const response = await Api.post("/TransactionCategory", CategoryDto);
      return response.data;
    } catch (error) {
      console.error("Error :", error);
      throw error;
    }
};
  
export const updateCategory = async (id, CategoryDto) => {
    try {
      const response = await Api.put(`/TransactionCategory/${id}`, CategoryDto);
      return response.data;
    } catch (error) {
      console.error(`Error updating category with ID ${id}:`, error);
      throw error;
    }
  };
  
  
  export const removeCategory = async (id) => {
    try {
      await Api.delete(`/TransactionCategory/${id}`);  // Ensure `id` is passed correctly here
    } catch (error) {
      console.error(`Error deleting category with ID ${id}:`, error);
      throw error;
    }
  };
  