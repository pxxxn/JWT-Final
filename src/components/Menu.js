// Menu.js
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import '../styles/Menu.css';

const Menu = ({ username, onToggleTokens }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    Swal.fire({
      title: '¿Seguro que quieres salir?',
      text: "¡No te vayas!",
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, salir',
      cancelButtonText: 'Cancelar',
      background: '#fff',
      backdrop: `
        rgba(0,0,0,0.4)
        url("/images/crying-cat.gif")
        center top
        no-repeat
      `,
      showClass: {
        popup: 'animate__animated animate__fadeInDown'
      },
      hideClass: {
        popup: 'animate__animated animate__fadeOutUp'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        navigate('/');
        
        // Efecto de confeti al salir (opcional)
        if (window.confetti) {
          window.confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
          });
        }
      }
    });
  };

  return (
    <div className="menu-container">
      <div className="menu-header">
        <h2>Bienvenido, {username} </h2>
      </div>

      <div className="menu-links">
        <button onClick={() => navigate('/menu/libros')}>
          <span></span> Libros
        </button>
        <button onClick={() => navigate('/menu/autores')}>
          <span></span> Autores
        </button>
        <button onClick={onToggleTokens}>
          <span></span> Tokens
        </button>
        <button onClick={handleLogout}>
          <span></span> Cerrar sesión
        </button>
      </div>
    </div>
  );
};

export default Menu;