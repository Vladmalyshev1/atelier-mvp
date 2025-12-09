// src/components/LogoutButton.jsx
import { useNavigate } from 'react-router-dom';

export default function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Удаляем ВСЁ, что связано с авторизацией
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');           // ← старый ключ
    localStorage.removeItem('currentEmployee');
    localStorage.removeItem('hasRegistered'); // ← если есть
    navigate('/');
    };

  return (
    <button
      onClick={handleLogout}
      style={{
        background: 'none', border: 'none', fontSize: '14px', color: '#666',
        cursor: 'pointer', padding: '4px 8px', borderRadius: '4px'
      }}
      onMouseEnter={(e) => e.currentTarget.style.background = '#f5f5f5'}
      onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
    >
      Выход
    </button>
  );
}