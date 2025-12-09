// src/components/AdminRegisterScreen.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminRegisterScreen() {
  const [formData, setFormData] = useState({ name: '', phone: '', pin: '', role: 'employee' });
  const navigate = useNavigate();

  const formatPhone = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 1) return digits;
    if (digits.length <= 4) return `+7(${digits.slice(1)}`;
    if (digits.length <= 7) return `+7(${digits.slice(1, 4)})${digits.slice(4)}`;
    return `+7(${digits.slice(1, 4)})${digits.slice(4, 7)}-${digits.slice(7, 9)}-${digits.slice(9, 11)}`;
  };

  const handleSubmit = () => {
    const { name, phone, pin, role } = formData;
    if (!name || !phone || !pin) {
      alert('Заполните все поля');
      return;
    }
    if (phone.replace(/\D/g, '').length !== 11) {
      alert('Неверный формат телефона');
      return;
    }
    if (pin.length !== 6) {
      alert('PIN должен быть 6 цифр');
      return;
    }

    const employees = JSON.parse(localStorage.getItem('employees') || '[]');
    if (employees.some(e => e.phone === phone)) {
      alert('Такой номер уже зарегистрирован');
      return;
    }

    const newEmp = {
      id: Date.now().toString(),
      name,
      phone,
      pin: String(formData.pin),
      role,
      createdAt: new Date().toISOString(),
    };
    employees.push(newEmp);
    localStorage.setItem('employees', JSON.stringify(employees));
    alert('Сотрудник добавлен!');
    navigate('/admin');
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ maxWidth: '60%', margin: '0 auto' }}>
        <h2>Добавить сотрудника</h2>
        <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <div style={{ marginBottom: '12px' }}>
            <input
              placeholder="Имя"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              style={{ width: '100%', padding: '10px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
            />
          </div>
          <div style={{ marginBottom: '12px' }}>
            <input
              placeholder="+7(999)999-99-99"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: formatPhone(e.target.value) })}
              style={{ width: '100%', padding: '10px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
            />
          </div>
          <div style={{ marginBottom: '12px' }}>
            <input
              type="password"
              placeholder="PIN (6 цифр)"
              value={formData.pin}
              onChange={(e) => setFormData({ ...formData, pin: e.target.value.replace(/\D/g, '').slice(0, 6) })}
              style={{ width: '100%', padding: '10px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
            />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label>Роль:</label>
            <div style={{ display: 'flex', gap: '12px', marginTop: '6px' }}>
              <label>
                <input
                  type="radio"
                  checked={formData.role === 'employee'}
                  onChange={() => setFormData({ ...formData, role: 'employee' })}
                /> Сотрудник
              </label>
              <label>
                <input
                  type="radio"
                  checked={formData.role === 'admin'}
                  onChange={() => setFormData({ ...formData, role: 'admin' })}
                /> Администратор
              </label>
            </div>
          </div>
          <button
            onClick={handleSubmit}
            style={{ width: '100%', padding: '12px', background: '#6b46c1', color: 'white', border: 'none', borderRadius: '4px' }}
          >
            Добавить сотрудника
          </button>
          <button
            onClick={() => navigate('/admin')}
            style={{ width: '100%', padding: '12px', marginTop: '12px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
          >
            Отмена
          </button>
        </div>
      </div>
    </div>
  );
}