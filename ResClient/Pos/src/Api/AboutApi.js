import Api from "./Api";

export const fetchAll = async() => {
    try {
        const response = await Api.get("/BusinessSettings/general");
        return response.data;
      } catch (error) {
        console.error("Error Getting Data:", error);
        throw error;
      }
} 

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

export const updateGeneral = async (generalData) => {
    try {
      const response = await Api.put(`/BusinessSettings/general/edit`, generalData);
      return response.data;
    } catch (error) {
      console.error(`Error updating`);
      throw error;
    }
};

export const updateDays = async (DaysData) => {
    try {
      const response = await Api.put(`/BusinessSettings/days/edit`, DaysData);
      return response.data;
    } catch (error) {
      console.error(`Error updating`);
      throw error;
    }
};

export const uploadCompanyImage = async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    try {
        const response = await Api.put('/BusinessSettings/edit-company-img', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error uploading company image:', error);
        throw error;
    }
};

export const uploadDisplayImage = async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    try {
        const response = await Api.put('/BusinessSettings/edit-display-img', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error uploading display image:', error);
        throw error;
    }
};

export const getCompanyImage = async () => {
    try {
        const response = await Api.get('/BusinessSettings/company-img', {
            responseType: 'blob',  // This ensures the response is treated as a binary object (image)
        });

        // Create an image URL from the response data
        const imageUrl = URL.createObjectURL(response.data);
        return imageUrl;
    } catch (error) {
        console.error('Error fetching company image:', error);
        throw error;
    }
};

export const getDisplayImage = async () => {
    try {
        const response = await Api.get('/BusinessSettings/display-img', {
            responseType: 'blob',  // This ensures the response is treated as a binary object (image)
        });

        // Create an image URL from the response data
        const imageUrl = URL.createObjectURL(response.data);
        return imageUrl;
    } catch (error) {
        console.error('Error fetching display image:', error);
        throw error;
    }
};

export const fetchCharges = async() => {
    try {
        const response = await Api.get("/BusinessSettings/Charges");
        return response.data;
      } catch (error) {
        console.error("Error Getting Data:", error);
        throw error;
      }
  } 

export  const updateServiceCharge = async (serviceCharge) => {
    try {
      await Api.patch('/BusinessSettings/ServiceCharge', serviceCharge);
      alert('Service charge updated successfully!');
    } catch (err) {
      console.error('Error updating service charge:', err);
    }
  };

export  const updateDeliveryCharge = async (deliveryCharge) => {
    try {
      await Api.patch('/BusinessSettings/DeliveryCharge', deliveryCharge);
      alert('Delivery charge updated successfully!');
    } catch (err) {
      console.error('Error updating delivery charge:', err);
    }
  };
