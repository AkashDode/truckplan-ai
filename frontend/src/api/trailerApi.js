
import api from "./axios";

const trailerApi = {
  // Get all trailers
  getAll: async (params = {}) => {
    const response = await api.get("/trailers", { params });
    return response.data;
  },

  // Get trailer by ID
  getById: async (trailerId) => {
    const response = await api.get(`/trailers/${trailerId}`);
    return response.data;
  },

  // Register a new trailer
  create: async (trailerData) => {
    const response = await api.post("/trailers", trailerData);
    return response.data;
  },

  // Update trailer details
  update: async (trailerId, trailerData) => {
    const response = await api.put(
      `/trailers/${trailerId}`,
      trailerData
    );

    return response.data;
  },

  // Update trailer status
  updateStatus: async (trailerId, status) => {
    const response = await api.patch(
      `/trailers/${trailerId}/status`,
      { status }
    );

    return response.data;
  },

  // Delete trailer
  delete: async (trailerId) => {
    const response = await api.delete(`/trailers/${trailerId}`);
    return response.data;
  },
};

export default trailerApi;
