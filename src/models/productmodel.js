import api from '../services/api';

export const productModel = {
  fetchAllProducts: () => {
    return api.get('/products');
  },

  fetchProductById: (id) => {
    return api.get(`/products/${id}`);
  },
};
