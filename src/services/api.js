import axios from 'axios';

const API_BASE_URL = 'https://fakestoreapi.com';

const api = {
  get: async (endpoint) => {
    try {
      const response = await axios.get(`${API_BASE_URL}${endpoint}`);
      return response.data;
    } catch (error) {
      if (error.response) {
        throw new Error(`HTTP error! status: ${error.response.status}`);
      } else {
        throw new Error(`Network error: ${error.message}`);
      }
    }
  },
};

export default api;
