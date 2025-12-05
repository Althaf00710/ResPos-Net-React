import Api from "./Api"; // Assuming Api is an axios instance configured with the base URL

// Fetch all package items
export const fetchPackageItems = async () => {
  try {
    const response = await Api.get("/packageItem");
    return response.data;
  } catch (error) {
    console.error("Error fetching package items:", error);
    throw error;
  }
};

// Fetch a single package item by ID
export const fetchPackageItemById = async (id) => {
  try {
    const response = await Api.get(`/packageItem/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching package item with ID ${id}:`, error);
    throw error;
  }
};

// Create a new package item
export const createPackageItem = async (packageItem) => {
  try {
    const response = await Api.post("/packageItem", packageItem);
    return response.data;
  } catch (error) {
    console.error("Error creating package item:", error);
    throw error;
  }
};

// Update an existing package item
export const updatePackageItem = async (id, packageItem) => {
  try {
    const response = await Api.put(`/packageItem/${id}`, packageItem);
    return response.data;
  } catch (error) {
    console.error(`Error updating package item with ID ${id}:`, error);
    throw error;
  }
};

// Delete a package item
export const deletePackageItem = async (id) => {
  try {
    await Api.delete(`/packageItem/${id}`);
  } catch (error) {
    console.error(`Error deleting package item with ID ${id}:`, error);
    throw error;
  }
};
