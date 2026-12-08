
import api from "./axios";

const orderApi = {
  // Get all orders
  getAll: async (params = {}) => {
    const response = await api.get("/orders", { params });
    return response.data;
  },

  // Get order by ID
  getById: async (orderId) => {
    const response = await api.get(`/orders/${orderId}`);
    return response.data;
  },

  // Create a new freight order
  create: async (orderData) => {
    const response = await api.post("/orders", orderData);
    return response.data;
  },

  // Update an existing order
  update: async (orderId, orderData) => {
    const response = await api.put(
      `/orders/${orderId}`,
      orderData
    );
    return response.data;
  },

  // Delete an order
  delete: async (orderId) => {
    const response = await api.delete(`/orders/${orderId}`);
    return response.data;
  },

  // Update order status
  updateStatus: async (orderId, status) => {
    const response = await api.patch(
      `/orders/${orderId}/status`,
      { status }
    );

    return response.data;
  },
};

export default orderApi;
