import Api from './API.js';

export const fetchReviews = async () => {
    try {
      const response = await Api.get("/Review/webreviews");
      return response.data;
    } catch (error) {
      console.error("Error fetching categories with details:", error);
    }
};

export const CreateReviews = async (reviewData) => {
  try {
    const response = await Api.post(`/Review/`, reviewData);
    return response.data;
  } catch (error) {
    console.error('Error:', error);
  }
};