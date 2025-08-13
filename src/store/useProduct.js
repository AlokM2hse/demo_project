// src/hooks/useProduct.js
import { create } from 'zustand';
import { productModel } from '../models/productmodel';

export const useProduct = create((set) => ({
  products: [],
  product: null,
  loading: false,
  error: null,

  getProducts: async () => {
    set({ loading: true, error: null });
    try {
      const data = await productModel.fetchAllProducts();
      set({ products: data });
    } catch (err) {
      set({ error: err.message });
    } finally {
      set({ loading: false });
    }
  },

  getProductById: async (id) => {
    if (!id) return;
    set({ loading: true, error: null });
    try {
      const data = await productModel.fetchProductById(id);
      set({ product: data });
    } catch (err) {
      set({ error: err.message });
    } finally {
      set({ loading: false });
    }
  },
}));
