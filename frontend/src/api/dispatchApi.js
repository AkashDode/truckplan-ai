
import api from "./axios";

const dispatchApi = {
  // Get all dispatch records
  getAll: async (params = {}) => {
    const response = await api.get("/dispatches", { params });
    return response.data;
  },

  // Get dispatch by ID
  getById: async (dispatchId) => {
    const response = await api.get(`/dispatches/${dispatchId}`);
    return response.data;
  },

  // Create a new dispatch
  create: async (dispatchData) => {
    const response = await api.post("/dispatches", dispatchData);
    return response.data;
  },

  // Update dispatch
  update: async (dispatchId, dispatchData) => {
    const response = await api.put(
      `/dispatches/${dispatchId}`,
      dispatchData
    );

    return response.data;
  },

  // Update dispatch status
  updateStatus: async (dispatchId, status) => {
    const response = await api.patch(
      `/dispatches/${dispatchId}/status`,
      { status }
    );

    return response.data;
  },

  // Delete dispatch
  delete: async (dispatchId) => {
    const response = await api.delete(`/dispatches/${dispatchId}`);
    return response.data;
  },
};

export default dispatchApi;
