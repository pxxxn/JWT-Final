// Register.js
import React, { useState } from 'react';
import { registerUser } from '../api/authApi';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import '../styles/Register.css';

function Register() {
  const [form, setForm] = useState({
    username: '',
    password: '',
    securityQuestion: '',
    securityAnswer: ''
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    // Limpiar error cuando el usuario escribe
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.username.trim()) newErrors.username = 'Usuario requerido';
    if (!form.password.trim()) newErrors.password = 'Contraseña requerida';
    if (form.password.length < 6) newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    if (!form.securityQuestion.trim()) newErrors.securityQuestion = 'Pregunta requerida';
    if (!form.securityAnswer.trim()) newErrors.securityAnswer = 'Respuesta requerida';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    setIsLoading(true);
    
    try {
      await registerUser(form);
      
      await Swal.fire({
        title: '<strong>¡Registro exitoso!</strong>',
        html: '<div style="font-size: 1.2rem;">Tu cuenta ha sido creada con éxito</div>',
        icon: 'success',
        background: '#fff',
        showConfirmButton: false,
        timer: 2000,
        showClass: {
          popup: 'animate__animated animate__fadeInDown'
        },
        willOpen: () => {
          if (window.confetti) {
            window.confetti({
              particleCount: 100,
              spread: 70,
              origin: { y: 0.6 }
            });
          }
        }
      });
      
      navigate('/');
    } catch (error) {
      Swal.fire({
        title: '<strong style="color: #e74c3c;">Error</strong>',
        html: `<div style="color: #57606f;">${error.response?.data || error.message}</div>`,
        icon: 'error',
        background: '#fff',
        showConfirmButton: true,
        confirmButtonColor: '#e74c3c',
        showClass: {
          popup: 'animate__animated animate__headShake'
        }
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="register-form">
      <h2>Registro</h2>
      
      <div className="input-group">
        <input
          name="username"
          placeholder="Usuario"
          onChange={handleChange}
          value={form.username}
          className={errors.username ? 'input-error' : ''}
          required
        />
        {errors.username && <div className={`error-message ${errors.username ? 'show' : ''}`}>{errors.username}</div>}
      </div>
      
      <div className="input-group">
        <input
          name="password"
          type="password"
          placeholder="Contraseña"
          onChange={handleChange}
          value={form.password}
          className={errors.password ? 'input-error' : ''}
          required
        />
        {errors.password && <div className={`error-message ${errors.password ? 'show' : ''}`}>{errors.password}</div>}
      </div>
      
      <div className="input-group">
        <input
          name="securityQuestion"
          placeholder="Pregunta de seguridad"
          onChange={handleChange}
          value={form.securityQuestion}
          className={errors.securityQuestion ? 'input-error' : ''}
          required
        />
        {errors.securityQuestion && <div className={`error-message ${errors.securityQuestion ? 'show' : ''}`}>{errors.securityQuestion}</div>}
      </div>
      
      <div className="input-group">
        <input
          name="securityAnswer"
          placeholder="Respuesta de seguridad"
          onChange={handleChange}
          value={form.securityAnswer}
          className={errors.securityAnswer ? 'input-error' : ''}
          required
        />
        {errors.securityAnswer && <div className={`error-message ${errors.securityAnswer ? 'show' : ''}`}>{errors.securityAnswer}</div>}
      </div>
      
      <button type="submit" disabled={isLoading}>
        {isLoading ? (
          <>
            <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
            <span> Registrando...</span>
          </>
        ) : (
          'Registrar'
        )}
      </button>

      <div className="form-links">
        <Link to="/">¿Ya tienes cuenta? Inicia sesión</Link>
      </div>
    </form>
  );
}

export default Register;