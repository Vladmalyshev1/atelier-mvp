// src/components/AdminPanel.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LogoutButton from './LogoutButton';

export default function AdminPanel() {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', phone: '', pin: '' });
  const navigate = useNavigate();

  useEffect(() => {
    const emp = JSON.parse(localStorage.getItem('employees') || '[]');
    setEmployees(emp);
  }, []);

  const handleAddEmployee = () => {
    navigate('/admin/register');
  };

  const handleEdit = (emp) => {
    setEditingEmployee(emp.id);
    setEditForm({ name: emp.name, phone: emp.phone, pin: '' });
  };

  const handleSaveEdit = () => {
    const updated = employees.map(e => {
      if (e.id === editingEmployee) {
        return {
          ...e,
          name: editForm.name,
          phone: editForm.phone,
          pin: editForm.pin || e.pin,
        };
      }
      return e;
    });
    localStorage.setItem('employees', JSON.stringify(updated));
    setEmployees(updated);
    setEditingEmployee(null);
  };

  const currentEmployee = JSON.parse(localStorage.getItem('currentEmployee') || '{}');
  if (currentEmployee.role !== 'admin') {
    navigate('/calendar');
    return null;
  }

  return (
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ maxWidth: '60%', margin: '0 auto' }}>
        {/* Кнопка "Назад" слева */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <button
            onClick={() => navigate('/calendar')}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '16px',
              color: '#6b46c1',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            ← Назад
          </button>
          <div style={{ textAlign: 'right' }}>
            <h1>Панель администратора</h1>
            <p style={{ color: '#666', fontSize: '12px' }}>Управление сотрудниками</p>
          </div>
          <LogoutButton />
        </div>

        <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <button
            onClick={handleAddEmployee}
            style={{
              padding: '8px 16px', background: '#6b46c1', color: 'white', border: 'none',
              borderRadius: '4px', cursor: 'pointer', marginBottom: '20px'
            }}
          >
            ➕ Добавить сотрудника
          </button>

          {employees.map(emp => (
            <div key={emp.id} style={{ padding: '16px', borderBottom: '1px solid #eee', marginBottom: '16px' }}>
              {editingEmployee === emp.id ? (
                <div>
                  <input
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    placeholder="Имя"
                    style={{ width: '100%', padding: '6px', marginBottom: '8px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
                  />
                  <input
                    value={editForm.phone}
                    onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                    placeholder="Телефон"
                    style={{ width: '100%', padding: '6px', marginBottom: '8px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
                  />
                  <input
                    type="password"
                    value={editForm.pin}
                    onChange={(e) => setEditForm({ ...editForm, pin: e.target.value.replace(/\D/g, '').slice(0, 6) })}
                    placeholder="Новый PIN (6 цифр, оставьте пустым чтобы не менять)"
                    style={{ width: '100%', padding: '6px', marginBottom: '12px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
                  />
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={handleSaveEdit} style={{ flex: 1, padding: '6px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}>Сохранить</button>
                    <button onClick={() => setEditingEmployee(null)} style={{ flex: 1, padding: '6px', border: '1px solid #ccc', borderRadius: '4px' }}>Отмена</button>
                  </div>
                </div>
              ) : (
                <>
                  <div style={{ fontWeight: 'bold' }}>
                    {emp.role === 'admin' ? '🛡️ ' : '👤 '} {emp.name}
                    {emp.role === 'admin' && ' [Администратор]'}
                  </div>
                  <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>{emp.phone}</div>
                  <div style={{ fontSize: '10px', color: '#999' }}>Регистрация: {new Date(emp.createdAt).toLocaleDateString()}</div>
                  <button
                    onClick={() => handleEdit(emp)}
                    style={{ marginTop: '8px', padding: '4px 8px', background: '#6b46c1', color: 'white', border: 'none', borderRadius: '4px', fontSize: '12px' }}
                  >
                    ✏️ Редактировать
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}