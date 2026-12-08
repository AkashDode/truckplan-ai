
import api from "./axios";

const authApi = {
  // Check authentication service health
  health: async () => {
    const response = await api.get("/auth/health");
    return response.data;
  },

  // Login using username and password
  login: async (credentials) => {
    const response = await api.post("/auth/login", {
      username: credentials.username,
      password: credentials.password,
    });

    return response.data;
  },

  // Register a new company and user
  register: async (userData) => {
    const response = await api.post("/auth/register", {
      companyName: userData.companyName,
      username: userData.username,
      email: userData.email,
      password: userData.password,
      firstName: userData.firstName,
      lastName: userData.lastName,
    });

    return response.data;
  },

  // Store authentication token
  saveToken: (token) => {
    localStorage.setItem("truckplan_token", token);
  },

  // Retrieve authentication token
  getToken: () => {
    return localStorage.getItem("truckplan_token");
  },

  // Remove authentication token
  logout: () => {
    localStorage.removeItem("truckplan_token");
  },

  // Check whether a token exists
  isAuthenticated: () => {
    return Boolean(localStorage.getItem("truckplan_token"));
  },
};

export default authApi;
