import Api from "./Api"; 

// Fetch all users
export const fetchAllUsers = async () => {
  try {
    const response = await Api.get("/users/all");
    return response.data;
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
};

// Fetch a single user by ID
export const fetchUserDetails = async (id) => {
  try {
    const response = await Api.get(`/users/details/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching user with ID ${id}:`, error);
    throw error;
  }
};

// Create a new user
export const createUser = async (userDto) => {
  try {
    const response = await Api.post("/users", userDto);
    return response.data;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
};

// Update an existing user
export const updateUser = async (id, user) => {
  try {
    const response = await Api.put(`/users/update/${id}`, user);
    return response.data;
  } catch (error) {
    console.error(`Error updating user with ID ${id}:`, error);
    throw error;
  }
};

// Delete a user
export const removeUser = async (id) => {
  try {
    await Api.delete(`/users/remove/${id}`);
  } catch (error) {
    console.error(`Error deleting user with ID ${id}:`, error);
    throw error;
  }
};

// Login a user
export const loginUser = async (loginDto) => {
  try {
    const response = await Api.post("/users/login", loginDto);
    return response.data;
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
};

// Logout a user
export const logoutUser = async (userId) => {
  try {
    const response = await Api.post("/users/logout", { userId });
    return response.data;
  } catch (error) {
    console.error("Error logging out:", error);
    throw error;
  }
};
