
import api from "./axios";

const driverApi = {
  // Get all drivers
  getAll: async (params = {}) => {
    const response = await api.get("/drivers", { params });
    return response.data;
  },

  // Get driver by ID
  getById: async (driverId) => {
    const response = await api.get(`/drivers/${driverId}`);
    return response.data;
  },

  // Create driver
  create: async (driverData) => {
    const response = await api.post("/drivers", driverData);
    return response.data;
  },

  // Update driver
  update: async (driverId, driverData) => {
    const response = await api.put(
      `/drivers/${driverId}`,
      driverData
    );

    return response.data;
  },

  // Update driver status
  updateStatus: async (driverId, status) => {
    const response = await api.patch(
      `/drivers/${driverId}/status`,
      { status }
    );

    return response.data;
  },

  // Delete driver
  delete: async (driverId) => {
    const response = await api.delete(`/drivers/${driverId}`);
    return response.data;
  },
};

export default driverApi;
