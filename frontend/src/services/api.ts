import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;

// Auth API
export const authAPI = {
  login: (username: string, password: string) =>
    api.post('/auth/users/login/', { username, password }),
  register: (data: any) =>
    api.post('/auth/users/register/', data),
  logout: () =>
    api.post('/auth/users/logout/'),
  getCurrentUser: () =>
    api.get('/auth/users/me/'),
};

// Workflows API
export const workflowsAPI = {
  getAll: () => api.get('/workflows/'),
  getById: (id: number) => api.get(`/workflows/${id}/`),
  create: (data: any) => api.post('/workflows/', data),
  update: (id: number, data: any) => api.patch(`/workflows/${id}/`, data),
  delete: (id: number) => api.delete(`/workflows/${id}/`),
  addStep: (id: number, data: any) => api.post(`/workflows/${id}/add_step/`, data),
};

// Documents API
export const documentsAPI = {
  getAll: () => api.get('/documents/'),
  getById: (id: number) => api.get(`/documents/${id}/`),
  create: (data: FormData) => api.post('/documents/', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  update: (id: number, data: any) => api.patch(`/documents/${id}/`, data),
  delete: (id: number) => api.delete(`/documents/${id}/`),
  download: (id: number) => api.get(`/documents/${id}/download/`, {
    responseType: 'blob',
  }),
};

// Visualizations API
export const visualizationsAPI = {
  getAll: () => api.get('/visualizations/'),
  getById: (id: number) => api.get(`/visualizations/${id}/`),
  create: (data: any) => api.post('/visualizations/', data),
  update: (id: number, data: any) => api.patch(`/visualizations/${id}/`, data),
  delete: (id: number) => api.delete(`/visualizations/${id}/`),
  getDataSources: () => api.get('/visualizations/data-sources/'),
};
