import Api from './API.js';

export const fetchDays = async() => {
    try {
        const response = await Api.get("/BusinessSettings/days/view");
        return response.data;
      } catch (error) {
        console.error("Error Getting Data:", error);
        throw error;
      }
} 

export const fetchGeneral = async() => {
    try {
        const response = await Api.get("/BusinessSettings/general/view");
        return response.data;
      } catch (error) {
        console.error("Error Getting Data:", error);
        throw error;
      }
} 

export const fetchCharges = async() => {
  try {
      const response = await Api.get("/BusinessSettings/Charges");
      return response.data;
    } catch (error) {
      console.error("Error Getting Data:", error);
      throw error;
    }
} 