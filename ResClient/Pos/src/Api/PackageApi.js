import Api from "./Api"; 

// Fetch all packages
export const fetchPackages = async () => {
  try {
    const response = await Api.get("/package");
    return response.data;
  } catch (error) {
    console.error("Error fetching packages:", error);
    throw error;
  }
};

// Fetch a single package by ID
export const fetchPackageById = async (id) => {
  try {
    const response = await Api.get(`/package/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching package with ID ${id}:`, error);
    throw error;
  }
};

// Create a new package
export const createPackage = async (packageData) => {
  try {
    const response = await Api.post("/package", packageData);
    return response.data;
  } catch (error) {
    console.error("Error creating package:", error);
    throw error;
  }
};

// Update an existing package
export const updatePackage = async (id, packageData) => {
  try {
    const response = await Api.put(`/package/${id}`, packageData);
    return response.data;
  } catch (error) {
    console.error(`Error updating package with ID ${id}:`, error);
    throw error;
  }
};

// Delete a package
export const deletePackage = async (id) => {
  try {
    await Api.delete(`/package/${id}`);
  } catch (error) {
    console.error(`Error deleting package with ID ${id}:`, error);
    throw error;
  }
};
