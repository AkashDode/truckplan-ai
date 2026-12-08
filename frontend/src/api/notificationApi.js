
import api from "./axios";

const notificationApi = {
  // Get all notifications
  getAll: async (params = {}) => {
    const response = await api.get("/notifications", { params });
    return response.data;
  },

  // Get notification by ID
  getById: async (notificationId) => {
    const response = await api.get(
      `/notifications/${notificationId}`
    );

    return response.data;
  },

  // Get unread notification count
  getUnreadCount: async () => {
    const response = await api.get("/notifications/unread/count");
    return response.data;
  },

  // Mark one notification as read
  markAsRead: async (notificationId) => {
    const response = await api.patch(
      `/notifications/${notificationId}/read`
    );

    return response.data;
  },

  // Mark all notifications as read
  markAllAsRead: async () => {
    const response = await api.patch("/notifications/read-all");
    return response.data;
  },

  // Delete notification
  delete: async (notificationId) => {
    const response = await api.delete(
      `/notifications/${notificationId}`
    );

    return response.data;
  },
};

export default notificationApi;
