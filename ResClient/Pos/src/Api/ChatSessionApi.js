import Api from "./Api"; // Assuming Api is an axios instance configured with the base URL

// Fetch all chat sessions
export const fetchChatSessions = async () => {
  try {
    const response = await Api.get("/chatSession");
    return response.data;
  } catch (error) {
    console.error("Error fetching chat sessions:", error);
    throw error;
  }
};

// Fetch a single chat session by ID
export const fetchChatSessionById = async (id) => {
  try {
    const response = await Api.get(`/chatSession/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching chat session with ID ${id}:`, error);
    throw error;
  }
};

// Create a new chat session
export const createChatSession = async (chatSession) => {
  try {
    const response = await Api.post("/chatSession", chatSession);
    return response.data;
  } catch (error) {
    console.error("Error creating chat session:", error);
    throw error;
  }
};

// Update an existing chat session
export const updateChatSession = async (id, chatSession) => {
  try {
    const response = await Api.put(`/chatSession/${id}`, chatSession);
    return response.data;
  } catch (error) {
    console.error(`Error updating chat session with ID ${id}:`, error);
    throw error;
  }
};

// Delete a chat session
export const deleteChatSession = async (id) => {
  try {
    await Api.delete(`/chatSession/${id}`);
  } catch (error) {
    console.error(`Error deleting chat session with ID ${id}:`, error);
    throw error;
  }
};
