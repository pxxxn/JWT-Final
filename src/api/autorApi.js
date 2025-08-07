// src/api/autorApi.js
import api from './axiosInstance';

const AUTOR_BASE_URL = 'https://www.autorfinaljwt.somee.com/api/Autor';

export const getAutores = () => api.get(AUTOR_BASE_URL);
export const getAutorById = (id) => api.get(`${AUTOR_BASE_URL}/${id}`);
export const createAutor = (autor) => api.post(AUTOR_BASE_URL, autor);
