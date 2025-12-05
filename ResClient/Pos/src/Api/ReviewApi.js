import Api from "./Api";

export const fetchReviews = async () => {
  try {
    const response = await Api.get("/Review");
    return response.data;
  } catch (error) {
    console.error("Error fetching reviews:", error);
    throw error;
  }
};

export const ToggleReviews = async (id, isApproved) => {
  try {
    const response = await Api.patch(`/Review/${id}`, JSON.stringify(isApproved), {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error updating review status:", error);
    throw error;
  }
};


export const getTodayReviewCount = async () => {
  try {
      const response = await Api.get('/Review/reviewsToday');
      return response.data;  
  } catch (error) {
      console.error('Error fetching today\'s reviews:', error);
      throw error;
  }
};
