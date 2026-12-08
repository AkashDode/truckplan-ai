
import api from "./axios";

const truckApi = {
  // Get all trucks
  getAll: async (params = {}) => {
    const response = await api.get("/trucks", { params });
    return response.data;
  },

  // Get truck by ID
  getById: async (truckId) => {
    const response = await api.get(`/trucks/${truckId}`);
    return response.data;
  },

  // Register a new truck
  create: async (truckData) => {
    const response = await api.post("/trucks", truckData);
    return response.data;
  },

  // Update truck details
  update: async (truckId, truckData) => {
    const response = await api.put(
      `/trucks/${truckId}`,
      truckData
    );

    return response.data;
  },

  // Update truck status
  updateStatus: async (truckId, status) => {
    const response = await api.patch(
      `/trucks/${truckId}/status`,
      { status }
    );

    return response.data;
  },

  // Delete truck
  delete: async (truckId) => {
    const response = await api.delete(`/trucks/${truckId}`);
    return response.data;
  },
};

export default truckApi;
