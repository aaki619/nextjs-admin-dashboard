

import { create } from 'zustand';
import { getProducts, getProductsByCategory, getCategories } from '@/services/api';

const useProductStore = create((set) => ({
  products: [],
  categories: [],
  total: 0,
  loading: false,

  fetchProducts: async (limit, skip) => {
    set({ loading: true });
    try {
      const data = await getProducts(limit, skip);
      set({ products: data.products, total: data.total, loading: false });
    } catch (error) {
      set({ loading: false });
    }
  },

  fetchByCategory: async (category) => {
    set({ loading: true });
    try {
      const data = await getProductsByCategory(category);
      set({ products: data.products, total: data.total, loading: false });
    } catch (error) {
      set({ loading: false });
    }
  },

  fetchCategories: async () => {
    try {
      const data = await getCategories();
      set({ categories: data });
    } catch (error) {
      console.error(error);
    }
  }
}));

export default useProductStore;