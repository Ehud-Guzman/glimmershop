import axios from "axios";

// 🌍 Base URL
const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
});

// 👤 --- AUTH ---
export const loginUser = async (email, password) => {
  const res = await API.post("/auth/login", { email, password });
  return res.data;
};

export const registerUser = async (userData) => {
  const res = await API.post("/auth/register", userData);
  return res.data;
};

// 🧩 --- PRODUCTS ---
export const fetchProducts = async (params = {}) => {
  const res = await API.get("/products", { params });
  return res.data.products || [];
};

export const fetchCategories = async () => {
  const res = await API.get("/products/categories");
  return res.data.categories || [];
};

// 🛍️ --- CART ---
export const fetchCart = async (token) => {
  const res = await API.get("/cart", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data.cart;
};

// 💸 --- ORDERS ---
export const placeOrder = async (orderData, token) => {
  const res = await API.post("/orders", orderData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// 💳 --- ORDERS ---
export const fetchOrders = async (token) => {
  const res = await API.get("/orders", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data.orders || [];
};


export default API;
