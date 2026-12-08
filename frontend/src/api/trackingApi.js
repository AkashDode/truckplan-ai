
import api from "./axios";

const trackingApi = {
  // Get all shipments
  getAll: async (params = {}) => {
    const response = await api.get("/shipments", { params });
    return response.data;
  },

  // Get shipment by ID
  getById: async (shipmentId) => {
    const response = await api.get(`/shipments/${shipmentId}`);
    return response.data;
  },

  // Track shipment using tracking number
  trackShipment: async (trackingNumber) => {
    const response = await api.get(
      `/tracking/${encodeURIComponent(trackingNumber)}`
    );

    return response.data;
  },

  // Get tracking events for a shipment
  getTrackingEvents: async (shipmentId) => {
    const response = await api.get(
      `/shipments/${shipmentId}/tracking-events`
    );

    return response.data;
  },

  // Add a tracking event
  addTrackingEvent: async (shipmentId, eventData) => {
    const response = await api.post(
      `/shipments/${shipmentId}/tracking-events`,
      eventData
    );

    return response.data;
  },

  // Update shipment status
  updateStatus: async (shipmentId, status) => {
    const response = await api.patch(
      `/shipments/${shipmentId}/status`,
      { status }
    );

    return response.data;
  },
};

export default trackingApi;
