import axios from 'axios';
import toast from 'react-hot-toast';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
});

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || 'Something went wrong';
    toast.error(message);
    return Promise.reject(error);
  }
);

export const fetchIncidents = () => api.get('/incidents');
export const createIncident = (data) => api.post('/incidents', data);
export const updateIncident = (id, data) => api.patch(`/incidents/${id}`, data);
export const deleteIncident = (id) => api.delete(`/incidents/${id}`);

export const fetchResources = () => api.get('/resources');
export const updateResource = (id, data) => api.patch(`/resources/${id}`, data);

export const fetchAlerts = () => api.get('/alerts');
export const createAlert = (data) => api.post('/alerts', data);

export const fetchTeams = () => api.get('/teams');
export const updateTeam = (id, data) => api.patch(`/teams/${id}`, data);

export const fetchAnalytics = (params) => api.get('/analytics', { params });
export const generateReport = (params) => api.get('/reports/generate', { params, responseType: 'blob' });