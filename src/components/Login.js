// Login.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../api/authApi';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import '../styles/Login.css';

const MySwal = withReactContent(Swal);

function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Efecto de confeti al cargar (opcional)
    if (window.confetti) {
      window.confetti({
        particleCount: 30,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const { data } = await loginUser(form);
      localStorage.setItem('token', data.token);
      localStorage.setItem('username', form.username);
      localStorage.setItem('refreshToken', data.refreshToken);
      
      await MySwal.fire({
        title: <strong>¡Bienvenido!</strong>,
        html: <i>Login exitoso</i>,
        icon: 'success',
        background: '#fff',
        backdrop: `
          rgba(0,0,0,0.4)
          url("/images/nyan-cat.gif")
          left top
          no-repeat
        `,
        showConfirmButton: false,
        timer: 2000,
        showClass: {
          popup: 'animate__animated animate__fadeInDown'
        },
        hideClass: {
          popup: 'animate__animated animate__fadeOutUp'
        }
      });
      
      navigate('/menu');
    } catch (error) {
      MySwal.fire({
        title: <strong style={{ color: '#ff4757' }}>Error</strong>,
        html: <p style={{ color: '#57606f' }}>{error.response?.data || error.message}</p>,
        icon: 'error',
        background: '#fff',
        showConfirmButton: true,
        confirmButtonColor: '#ff4757',
        showClass: {
          popup: 'animate__animated animate__headShake'
        },
        footer: '<a href="/reset">¿Olvidaste tu contraseña?</a>'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="login-form">
      <h2>Iniciar Sesión</h2>
      <input
        name="username"
        placeholder="Usuario"
        onChange={handleChange}
        required
      />
      <input
        name="password"
        type="password"
        placeholder="Contraseña"
        onChange={handleChange}
        required
      />
      <button type="submit" disabled={isLoading}>
        {isLoading ? (
          <>
            <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
            <span> Cargando...</span>
          </>
        ) : (
          'Iniciar sesión'
        )}
      </button>

      <div className="form-links">
        <Link to="/register">¿No tienes cuenta? Regístrate</Link>
        <Link to="/reset">¿Olvidaste tu contraseña?</Link>
      </div>
    </form>
  );
}

export default Login;