import axios from 'axios';

const api = axios.create({
  baseURL: 'https://dummyjson.com',
});

// 1. Login Function
export const loginUser = async (username, password) => {
  const response = await api.post('/auth/login', { username, password });
  return response.data;
};

// 2. Get All Users  
export const getUsers = async (limit = 10, skip = 0) => {
  const response = await api.get(`/users?limit=${limit}&skip=${skip}`);
  return response.data;
};

// 3. Search Users  
export const searchUsers = async (query) => {
  const response = await api.get(`/users/search?q=${query}`);
  return response.data;
};

// 4. Single User Detail
export const getSingleUser = async (id) => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};

// 5. Get All Products
export const getProducts = async (limit = 10, skip = 0) => {
  const response = await api.get(`/products?limit=${limit}&skip=${skip}`);
  return response.data;
};

// 6. Get Categories
export const getCategories = async () => {
  const response = await api.get('/products/categories');
  return response.data;
};

// 7. Filter Products by Category
export const getProductsByCategory = async (category) => {
  const response = await api.get(`/products/category/${category}`);
  return response.data;
};

// 8. Single Product Detail
export const getSingleProduct = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};