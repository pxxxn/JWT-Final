// src/api/libroApi.js
import api from './axiosInstance';

const LIBRO_BASE_URL = 'https://www.libreriaauth.somee.com/api/LibroMaterial';

export const getLibros = () => api.get(LIBRO_BASE_URL);
export const getLibroById = (id) => api.get(`${LIBRO_BASE_URL}/${id}`);
export const createLibro = (libro) => api.post(LIBRO_BASE_URL, libro);
