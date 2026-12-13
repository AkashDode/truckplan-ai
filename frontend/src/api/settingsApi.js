
import api from "./axios";

const settingsApi = {
  getAccount: async () => {
    const response = await api.get("/settings/account");
    return response.data;
  },

  updateAccount: async (data) => {
    const response = await api.put("/settings/account", data);
    return response.data;
  },

  getCompany: async () => {
    const response = await api.get("/settings/company");
    return response.data;
  },

  updateCompany: async (data) => {
    const response = await api.put("/settings/company", data);
    return response.data;
  },

  changePassword: async (data) => {
    const response = await api.put("/settings/password", data);
    return response.data;
  },
};

export default settingsApi;
