
import api from "./axios";

const reportApi = {
  // Get dashboard summary statistics
  getDashboardSummary: async (params = {}) => {
    const response = await api.get("/reports/dashboard", { params });
    return response.data;
  },

  // Get order reports
  getOrderReport: async (params = {}) => {
    const response = await api.get("/reports/orders", { params });
    return response.data;
  },

  // Get dispatch reports
  getDispatchReport: async (params = {}) => {
    const response = await api.get("/reports/dispatches", { params });
    return response.data;
  },

  // Get fleet reports
  getFleetReport: async (params = {}) => {
    const response = await api.get("/reports/fleet", { params });
    return response.data;
  },

  // Get driver reports
  getDriverReport: async (params = {}) => {
    const response = await api.get("/reports/drivers", { params });
    return response.data;
  },

  // Export report
  exportReport: async (reportType, params = {}) => {
    const response = await api.get(
      `/reports/${reportType}/export`,
      {
        params,
        responseType: "blob",
      }
    );

    return response.data;
  },
};

export default reportApi;
