// ResetPassword.js
import React, { useState } from 'react';
import { resetPassword } from '../api/authApi';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import '../styles/ResetPassword.css';

const MySwal = withReactContent(Swal);

function ResetPassword() {
  const [form, setForm] = useState({
    username: '',
    securityAnswer: '',
    newPassword: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    
    // Limpiar error cuando el usuario escribe
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
    
    // Calcular fortaleza de la contraseña
    if (name === 'newPassword') {
      checkPasswordStrength(value);
    }
  };

  const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 6) strength += 1;
    if (password.length >= 8) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;
    setPasswordStrength(strength);
  };

  const validate = () => {
    const newErrors = {};
    if (!form.username.trim()) newErrors.username = 'Usuario requerido';
    if (!form.securityAnswer.trim()) newErrors.securityAnswer = 'Respuesta requerida';
    if (!form.newPassword.trim()) newErrors.newPassword = 'Contraseña requerida';
    if (form.newPassword.length < 6) newErrors.newPassword = 'La contraseña debe tener al menos 6 caracteres';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    setIsLoading(true);
    
    try {
      await resetPassword(form);
      
      await MySwal.fire({
        title: <strong>¡Contraseña actualizada!</strong>,
        html: <p>Tu contraseña ha sido cambiada con éxito</p>,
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
      MySwal.fire({
        title: <strong style={{ color: '#e74c3c' }}>Error</strong>,
        html: <p style={{ color: '#57606f' }}>{error.response?.data || error.message}</p>,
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

  const getPasswordStrengthClass = () => {
    if (passwordStrength <= 2) return 'weak';
    if (passwordStrength <= 4) return 'medium';
    return 'strong';
  };

  return (
    <form onSubmit={handleSubmit} className="reset-form">
      <h2>Restablecer contraseña</h2>
      
      <div className="input-group">
        <input
          name="username"
          placeholder="Usuario"
          value={form.username}
          onChange={handleChange}
          className={errors.username ? 'input-error' : ''}
          required
        />
        {errors.username && <div className={`error-message ${errors.username ? 'show' : ''}`}>{errors.username}</div>}
      </div>
      
      <div className="input-group">
        <input
          name="securityAnswer"
          placeholder="Respuesta de seguridad"
          value={form.securityAnswer}
          onChange={handleChange}
          className={errors.securityAnswer ? 'input-error' : ''}
          required
        />
        {errors.securityAnswer && <div className={`error-message ${errors.securityAnswer ? 'show' : ''}`}>{errors.securityAnswer}</div>}
      </div>
      
      <div className="input-group password-toggle">
        <input
          name="newPassword"
          type={showPassword ? 'text' : 'password'}
          placeholder="Nueva contraseña"
          value={form.newPassword}
          onChange={handleChange}
          className={errors.newPassword ? 'input-error' : ''}
          required
        />
        <span 
          className="toggle-icon"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? '👁️' : '👁️‍🗨️'}
        </span>
        {errors.newPassword && <div className={`error-message ${errors.newPassword ? 'show' : ''}`}>{errors.newPassword}</div>}
        
        {form.newPassword && (
          <>
            <div className="password-strength">
              <div className={`strength-bar ${getPasswordStrengthClass()}`}></div>
            </div>
            <small style={{ display: 'block', textAlign: 'left', color: '#7f8c8d' }}>
              Fortaleza: {
                passwordStrength <= 2 ? 'Débil' : 
                passwordStrength <= 4 ? 'Media' : 'Fuerte'
              }
            </small>
          </>
        )}
      </div>
      
      <button type="submit" disabled={isLoading}>
        {isLoading ? (
          <>
            <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
            <span> Actualizando...</span>
          </>
        ) : (
          'Actualizar contraseña'
        )}
      </button>

      <div className="form-links">
        <Link to="/">Volver al login</Link>
      </div>
    </form>
  );
}

export default ResetPassword;