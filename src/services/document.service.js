import apiClient from './api.service';

export const documentService = {
  getAllDocuments: async (params = {}) => {
    const response = await apiClient.get('/documents', { params });
    return response.data;
  },

  getDocumentById: async (id) => {
    const response = await apiClient.get(`/documents/${id}`);
    return response.data;
  },

  createDocument: async (data) => {
    const response = await apiClient.post('/documents', data);
    return response.data;
  },

  updateDocument: async (id, data) => {
    const response = await apiClient.put(`/documents/${id}`, data);
    return response.data;
  },

  deleteDocument: async (id) => {
    const response = await apiClient.delete(`/documents/${id}`);
    return response.data;
  },

  uploadDocument: async (formData, onProgress) => {
    const response = await apiClient.post('/documents/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (progressEvent) => {
        if (onProgress) {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          onProgress(percentCompleted);
        }
      },
    });
    return response.data;
  },

  searchDocuments: async (query, filters = {}) => {
    const response = await apiClient.get('/documents/search', {
      params: { query, ...filters },
    });
    return response.data;
  },

  getDocumentVersions: async (id) => {
    const response = await apiClient.get(`/documents/${id}/versions`);
    return response.data;
  },

  shareDocument: async (id, data) => {
    const response = await apiClient.post(`/documents/${id}/share`, data);
    return response.data;
  },

  getAuditLog: async (id) => {
    const response = await apiClient.get(`/documents/${id}/audit`);
    return response.data;
  },
};
