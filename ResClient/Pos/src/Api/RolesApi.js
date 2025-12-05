import Api from "./Api";

// Fetch all roles
export const fetchRoles = async () => {
  try {
    const response = await Api.get("/Role");
    return response.data;
  } catch (error) {
    console.error("Error fetching roles:", error);
    throw error;
  }
};

// Fetch a single role by ID
export const fetchRoleById = async (id) => {
  try {
    const response = await Api.get(`/role/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching role with ID ${id}:`, error);
    throw error;
  }
};

// Create a new role
export const createRole = async (role) => {
  try {
    const response = await Api.post("/role/createnew", role);
    return response.data;
  } catch (error) {
    console.error("Error creating role:", error);
    throw error;
  }
};

// Update an existing role
export const updateRole = async (id, role) => {
  try {
    const response = await Api.put(`/role/${id}`, role);
    return response.data;
  } catch (error) {
    console.error(`Error updating role with ID ${id}:`, error);
    throw error;
  }
};

// Delete a role
export const deleteRole = async (id) => {
  try {
    await Api.delete(`/role/${id}`);
  } catch (error) {
    console.error(`Error deleting role with ID ${id}:`, error);
    throw error;
  }
};
