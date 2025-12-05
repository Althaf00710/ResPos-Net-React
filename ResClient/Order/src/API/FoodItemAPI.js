import Api from "./API";

export const getImage = async (imageUrl) => {
    try {
      const response = await Api.get(`/foodItem/get-image`, {
        params: { imageUrl },
        responseType: 'blob',  
      });
      return URL.createObjectURL(response.data); 
    } catch (error) {
      console.error("Error fetching image:", error);
      throw error;
    }
};