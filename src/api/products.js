import axios from 'axios';

const BASE = 'https://fakestoreapi.com';

// Fetch all products (limited to 12 for performance)
export const fetchProducts = async (category = '') => {
  const url = category && category !== 'all'
    ? `${BASE}/products/category/${encodeURIComponent(category)}`
    : `${BASE}/products?limit=12`;
  const { data } = await axios.get(url);
  return data;
};

// Fetch categories
export const fetchCategories = async () => {
  const { data } = await axios.get(`${BASE}/products/categories`);
  return data;
};

// Fetch single product
export const fetchProductById = async (id) => {
  const { data } = await axios.get(`${BASE}/products/${id}`);
  return data;
};
