import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Clients
export const getClients = (params) => api.get('/clients', { params });
export const getClient = (id) => api.get(`/clients/${id}`);
export const createClient = (data) => api.post('/clients', data);
export const updateClient = (id, data) => api.put(`/clients/${id}`, data);
export const deleteClient = (id) => api.delete(`/clients/${id}`);
export const addClientNote = (id, data) => api.post(`/clients/${id}/notes`, data);

// Volunteers
export const getVolunteers = (params) => api.get('/volunteers', { params });
export const getVolunteer = (id) => api.get(`/volunteers/${id}`);
export const createVolunteer = (data) => api.post('/volunteers', data);
export const updateVolunteer = (id, data) => api.put(`/volunteers/${id}`, data);
export const deleteVolunteer = (id) => api.delete(`/volunteers/${id}`);
export const updateVolunteerHours = (id, hours) => api.patch(`/volunteers/${id}/hours`, { hours });

// Staff
export const getStaff = (params) => api.get('/staff', { params });
export const getStaffMember = (id) => api.get(`/staff/${id}`);
export const createStaff = (data) => api.post('/staff', data);
export const updateStaff = (id, data) => api.put(`/staff/${id}`, data);
export const deleteStaff = (id) => api.delete(`/staff/${id}`);

// Referrals
export const getReferrals = (params) => api.get('/referrals', { params });
export const getReferral = (id) => api.get(`/referrals/${id}`);
export const createReferral = (data) => api.post('/referrals', data);
export const updateReferral = (id, data) => api.put(`/referrals/${id}`, data);
export const deleteReferral = (id) => api.delete(`/referrals/${id}`);

// Import
export const importClients = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return api.post('/import/clients', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const importVolunteers = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return api.post('/import/volunteers', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

// Dashboard
export const getDashboardStats = () => api.get('/dashboard/stats');

export default api;

