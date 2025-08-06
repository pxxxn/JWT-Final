// Autores.js
import React, { useEffect, useState } from 'react';
import { getAutores, createAutor, getAutorById } from '../api/autorApi';
import Swal from 'sweetalert2';
import '../styles/Autores.css';

const Autores = () => {
  const [autores, setAutores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [searching, setSearching] = useState(false);

  const [nuevoAutor, setNuevoAutor] = useState({
    nombre: '',
    apellido: '',
    fechaNacimiento: '',
  });

  const [autorId, setAutorId] = useState('');
  const [autorBuscado, setAutorBuscado] = useState(null);

  useEffect(() => {
    fetchAutores();
  }, []);

  const fetchAutores = async () => {
    setLoading(true);
    try {
      const { data } = await getAutores();
      setAutores(data);
    } catch (error) {
      console.error('Error al obtener autores:', error);
      Swal.fire({
        title: 'Error',
        text: 'No se pudieron cargar los autores',
        icon: 'error',
        confirmButtonColor: '#6a11cb'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChangeNuevoAutor = (e) => {
    const { name, value } = e.target;

    if (name === 'fechaNacimiento') {
      const isoDate = value ? new Date(value).toISOString() : '';
      setNuevoAutor({
        ...nuevoAutor,
        fechaNacimiento: isoDate,
      });
    } else {
      setNuevoAutor({
        ...nuevoAutor,
        [name]: value,
      });
    }
  };

  const handleSubmitNuevoAutor = async (e) => {
    e.preventDefault();
    setCreating(true);
    try {
      await createAutor(nuevoAutor);
      await Swal.fire({
        title: '¡Éxito!',
        text: 'Autor creado correctamente',
        icon: 'success',
        confirmButtonColor: '#6a11cb'
      });
      setNuevoAutor({ nombre: '', apellido: '', fechaNacimiento: '' });
      fetchAutores();
    } catch (error) {
      console.error('Error al crear autor:', error);
      Swal.fire({
        title: 'Error',
        text: error.response?.data || 'Error al crear autor',
        icon: 'error',
        confirmButtonColor: '#6a11cb'
      });
    } finally {
      setCreating(false);
    }
  };

  const handleBuscarAutor = async () => {
    if (!autorId.trim()) {
      Swal.fire({
        title: 'Oops...',
        text: 'Por favor ingresa un ID válido',
        icon: 'warning',
        confirmButtonColor: '#6a11cb'
      });
      return;
    }
    
    setSearching(true);
    try {
      const { data } = await getAutorById(autorId);
      setAutorBuscado(data);
    } catch (error) {
      console.error('Error al buscar autor:', error);
      Swal.fire({
        title: 'No encontrado',
        text: 'No se encontró autor con ese ID',
        icon: 'error',
        confirmButtonColor: '#6a11cb'
      });
      setAutorBuscado(null);
    } finally {
      setSearching(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>Cargando autores...</p>
      </div>
    );
  }

  return (
    <div className="autores-container">
      <h2>Administración de Autores</h2>

      {autores.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📚</div>
          <p>No hay autores registrados</p>
        </div>
      ) : (
        <>
          <h3>Listado de Autores</h3>
          <ul className="autor-lista">
            {autores.map((autor) => (
              <li key={autor.autorLibroGuid} className="autor-card">
                <strong>{autor.nombre} {autor.apellido}</strong>
                <p>GUID: {autor.autorLibroGuid}</p>
                <p>Nacido el: {new Date(autor.fechaNacimiento).toLocaleDateString()}</p>
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="form-section">
        <h3>Agregar nuevo autor</h3>
        <form onSubmit={handleSubmitNuevoAutor}>
          <div className="form-group">
            <label htmlFor="nombre">Nombre</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              className="form-control"
              placeholder="Nombre del autor"
              value={nuevoAutor.nombre}
              onChange={handleChangeNuevoAutor}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="apellido">Apellido</label>
            <input
              type="text"
              id="apellido"
              name="apellido"
              className="form-control"
              placeholder="Apellido del autor"
              value={nuevoAutor.apellido}
              onChange={handleChangeNuevoAutor}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="fechaNacimiento">Fecha de Nacimiento</label>
            <input
              type="date"
              id="fechaNacimiento"
              name="fechaNacimiento"
              className="form-control"
              value={nuevoAutor.fechaNacimiento ? nuevoAutor.fechaNacimiento.substring(0, 10) : ''}
              onChange={handleChangeNuevoAutor}
              required
            />
          </div>
          
          <button type="submit" className="btn btn-primary" disabled={creating}>
            {creating ? 'Creando...' : 'Crear Autor'}
          </button>
        </form>
      </div>

      <div className="form-section">
        <h3>Buscar autor por ID</h3>
        <div className="search-container">
          <input
            type="text"
            className="form-control"
            placeholder="Ingresa el GUID del autor"
            value={autorId}
            onChange={(e) => setAutorId(e.target.value)}
          />
          <button 
            className="btn btn-primary" 
            onClick={handleBuscarAutor}
            disabled={searching}
          >
            {searching ? 'Buscando...' : 'Buscar'}
          </button>
        </div>

        {autorBuscado && (
          <div className="search-result">
            <h4>Resultado de búsqueda</h4>
            <p><strong>{autorBuscado.nombre} {autorBuscado.apellido}</strong></p>
            <p>GUID: {autorBuscado.autorLibroGuid}</p>
            <p>Nacido el: {new Date(autorBuscado.fechaNacimiento).toLocaleDateString()}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Autores;