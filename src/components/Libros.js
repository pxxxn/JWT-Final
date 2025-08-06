// Libros.jsx
import React, { useEffect, useState } from 'react';
import { getLibros, createLibro } from '../api/libroApi';
import Swal from 'sweetalert2';
import '../styles/Libros.css';

const Libros = () => {
  const [libros, setLibros] = useState([]);
  const [nuevoLibro, setNuevoLibro] = useState({
    titulo: '',
    fechaPublicacion: '',
    autorLibro: '',
  });
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    fetchLibros();
  }, []);

  const fetchLibros = async () => {
    setLoading(true);
    try {
      const { data } = await getLibros();
      setLibros(data);
    } catch (error) {
      console.error('Error al obtener libros:', error);
      Swal.fire({
        title: 'Error',
        text: 'No se pudieron cargar los libros',
        icon: 'error',
        confirmButtonColor: '#e74c3c'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'fechaPublicacion') {
      setNuevoLibro({
        ...nuevoLibro,
        fechaPublicacion: new Date(value).toISOString(),
      });
    } else {
      setNuevoLibro({ ...nuevoLibro, [name]: value });
    }
  };

  const handleCrearLibro = async (e) => {
    e.preventDefault();
    setCreating(true);
    try {
      await createLibro(nuevoLibro);
      await Swal.fire({
        title: '¡Éxito!',
        text: 'Libro creado correctamente',
        icon: 'success',
        confirmButtonColor: '#e74c3c'
      });
      setNuevoLibro({ titulo: '', fechaPublicacion: '', autorLibro: '' });
      fetchLibros();
    } catch (error) {
      console.error('Error al crear libro:', error);
      Swal.fire({
        title: 'Error',
        text: error.response?.data || 'Error al crear libro',
        icon: 'error',
        confirmButtonColor: '#e74c3c'
      });
    } finally {
      setCreating(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>Cargando libros...</p>
      </div>
    );
  }

  return (
    <div className="libros-container">
      <h2>Administración de Libros</h2>

      {libros.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📖</div>
          <p>No hay libros registrados</p>
        </div>
      ) : (
        <>
          <h3>Listado de Libros</h3>
          <ul className="libros-lista">
            {libros.map((libro) => (
              <li key={libro.libreriaMaterialId} className="libro-card">
                <strong>{libro.titulo}</strong>
                <p>Publicado: {new Date(libro.fechaPublicacion).toLocaleDateString()}</p>
                <p>Autor GUID: {libro.autorLibro}</p>
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="form-section">
        <h3>Crear nuevo libro</h3>
        <form onSubmit={handleCrearLibro}>
          <div className="form-group">
            <label htmlFor="titulo">Título</label>
            <input
              type="text"
              id="titulo"
              name="titulo"
              className="form-control"
              placeholder="Título del libro"
              value={nuevoLibro.titulo}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="fechaPublicacion">Fecha de Publicación</label>
            <input
              type="date"
              id="fechaPublicacion"
              name="fechaPublicacion"
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="autorLibro">GUID del Autor</label>
            <input
              type="text"
              id="autorLibro"
              name="autorLibro"
              className="form-control"
              placeholder="GUID del autor"
              value={nuevoLibro.autorLibro}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={creating}>
            {creating ? 'Creando...' : 'Crear Libro'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Libros;
