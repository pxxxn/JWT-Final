import api from './axiosInstance'

const API_BASE = 'https://jwtmongo.somee.com/api/Auth';

export const registerUser = (data) => api.post(`${API_BASE}/register`, data);

export const loginUser = (data) => api.post(`${API_BASE}/login`, data);

export const resetPassword = (data) => api.post(`${API_BASE}/reset-password`, data);
