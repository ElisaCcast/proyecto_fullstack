// src/api/index.js
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";


export const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json", // Siempre JSON
  },
});

// Endpoints del backend
export const getRandomJoke = async () => api.get("/external/joke");
export const getUsers = async () => api.get("/users");
export const createUser = async (user) => api.post("/users", user);
export const updateUser = async (id, user) => api.put(`/users/${id}`, user);
export const deleteUser = async (id) => api.delete(`/users/${id}`);

console.log("API URL en React: ", process.env.REACT_APP_API_URL);