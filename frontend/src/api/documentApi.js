
import api from "./axios";

const documentApi = {
  // Get all company documents
  getAll: async (params = {}) => {
    const response = await api.get("/documents", { params });
    return response.data;
  },

  // Get document details
  getById: async (documentId) => {
    const response = await api.get(`/documents/${documentId}`);
    return response.data;
  },

  // Upload document
  upload: async (file, documentType) => {
    const formData = new FormData();

    formData.append("file", file);
    formData.append("documentType", documentType);

    const response = await api.post("/documents/upload", formData);

    return response.data;
  },

  // Download document
  download: async (documentId) => {
    const response = await api.get(
      `/documents/${documentId}/download`,
      { responseType: "blob" }
    );

    return response.data;
  },

  // Delete document
  delete: async (documentId) => {
    const response = await api.delete(`/documents/${documentId}`);
    return response.data;
  },
};

export default documentApi;
