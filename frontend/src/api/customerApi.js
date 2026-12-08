
import api from "./axios";

const customerApi = {
  // Get all customers
  getAll: async (params = {}) => {
    const response = await api.get("/customers", { params });
    return response.data;
  },

  // Get customer by ID
  getById: async (customerId) => {
    const response = await api.get(`/customers/${customerId}`);
    return response.data;
  },

  // Create a new customer
  create: async (customerData) => {
    const response = await api.post("/customers", customerData);
    return response.data;
  },

  // Update customer
  update: async (customerId, customerData) => {
    const response = await api.put(
      `/customers/${customerId}`,
      customerData
    );
    return response.data;
  },

  // Delete customer
  delete: async (customerId) => {
    const response = await api.delete(`/customers/${customerId}`);
    return response.data;
  },
};

export default customerApi;
