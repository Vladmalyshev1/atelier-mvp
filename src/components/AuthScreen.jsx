// src/components/AuthScreen.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AuthScreen() {
  const [step, setStep] = useState('select'); // 'select', 'login', 'register'
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [pin, setPin] = useState('');
  const [registerData, setRegisterData] = useState({ phone: '', name: '', pin: '', pinConfirm: '' });
  const navigate = useNavigate();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('employees') || '[]');
    setEmployees(saved);
    if (saved.length === 0) {
      setStep('register');
    }
  }, []);

  const formatPhone = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 1) return digits;
    if (digits.length <= 4) return `+7(${digits.slice(1)}`;
    if (digits.length <= 7) return `+7(${digits.slice(1, 4)})${digits.slice(4)}`;
    return `+7(${digits.slice(1, 4)})${digits.slice(4, 7)}-${digits.slice(7, 9)}-${digits.slice(9, 11)}`;
  };

  const handleRegister = () => {
    const { phone, name, pin, pinConfirm } = registerData;
    if (!phone || !name || !pin || !pinConfirm) {
      alert('Все поля обязательны');
      return;
    }
    if (phone.replace(/\D/g, '').length !== 11) {
      alert('Номер телефона должен содержать 11 цифр');
      return;
    }
    if (name.length < 2) {
      alert('Имя должно содержать минимум 2 символа');
      return;
    }
    if (pin.length !== 6 || !/^\d{6}$/.test(pin)) {
      alert('PIN должен быть из 6 цифр');
      return;
    }
    if (pin !== pinConfirm) {
      alert('PIN-коды не совпадают');
      return;
    }
    if (employees.some(e => e.phone === phone)) {
      alert('Сотрудник с таким номером уже зарегистрирован');
      return;
    }

    const role = employees.length === 0 ? 'admin' : 'employee';
    const newEmployee = {
      id: Date.now().toString(),
      phone: phone,
      name: name,
      pin: String(pin),
      role: role,
      createdAt: new Date().toISOString(),
    };

    const updated = [...employees, newEmployee];
    localStorage.setItem('employees', JSON.stringify(updated));
    setEmployees(updated);
    alert('Регистрация успешна!');
    setStep('select');
    setRegisterData({ phone: '', name: '', pin: '', pinConfirm: '' });
    // ✅ НЕ устанавливаем isLoggedIn — вход будет отдельно!
  };

  const handleLogin = () => {
    if (selectedEmployee && pin === selectedEmployee.pin) {
      localStorage.setItem('currentEmployee', JSON.stringify(selectedEmployee));
      localStorage.setItem('isLoggedIn', 'true');
      navigate('/calendar');
    } else {
      alert('Неверный PIN-код');
      setPin('');
    }
  };
  if (step === 'register') {
    return (
      <div style={{ padding: '20px', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
        <div style={{ maxWidth: '60%', margin: '0 auto' }}>
          <h2>Регистрация администратора</h2>
          <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <input
              placeholder="+7(999)999-99-99"
              value={registerData.phone}
              onChange={(e) => setRegisterData({ ...registerData, phone: formatPhone(e.target.value) })}
              style={{ width: '100%', padding: '10px', marginBottom: '12px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
            />
            <input
              placeholder="Ваше имя"
              value={registerData.name}
              onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
              style={{ width: '100%', padding: '10px', marginBottom: '12px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
            />
            <input
              type="password"
              placeholder="PIN (6 цифр)"
              value={registerData.pin}
              onChange={(e) => setRegisterData({ ...registerData, pin: e.target.value.replace(/\D/g, '').slice(0, 6) })}
              style={{ width: '100%', padding: '10px', marginBottom: '12px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
            />
            <input
              type="password"
              placeholder="Подтвердите PIN"
              value={registerData.pinConfirm}
              onChange={(e) => setRegisterData({ ...registerData, pinConfirm: e.target.value.replace(/\D/g, '').slice(0, 6) })}
              style={{ width: '100%', padding: '10px', marginBottom: '20px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
            />
            <button
              onClick={handleRegister}
              style={{ width: '100%', padding: '12px', background: '#6b46c1', color: 'white', border: 'none', borderRadius: '4px' }}
            >
              Зарегистрировать
            </button>
            {employees.length > 0 && (
              <button
                onClick={() => setStep('select')}
                style={{ width: '100%', padding: '12px', marginTop: '12px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
              >
                ← Уже есть аккаунт?
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (step === 'login' && selectedEmployee) {
    return (
      <div style={{ padding: '20px', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
        <div style={{ maxWidth: '60%', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div style={{ fontWeight: 'bold', fontSize: '18px' }}>{selectedEmployee.name}</div>
            <div style={{ color: '#666' }}>{selectedEmployee.phone}</div>
            <div style={{ fontSize: '12px', color: selectedEmployee.role === 'admin' ? '#e91e63' : '#666' }}>
              {selectedEmployee.role === 'admin' ? 'Администратор' : 'Сотрудник'}
            </div>
          </div>
          <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <h3>Введите PIN-код</h3>
            <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
              {[0,1,2,3,4,5].map(i => (
                <div key={i} style={{
                  width: '16px', height: '16px', border: '2px solid #6b46c1', borderRadius: '50%',
                  margin: '0 6px', background: i < pin.length ? '#6b46c1' : 'transparent'
                }}></div>
              ))}
            </div>
            <input
              type="password"
              inputMode="numeric"
              value={pin}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, '').slice(0, 6);
                setPin(val);
              }}
              placeholder="●●●●●●"
              style={{ width: '100%', padding: '10px', fontSize: '18px', textAlign: 'center', border: '1px solid #e0e0e0', borderRadius: '4px' }}
              maxLength="6"
            />
            <button
              onClick={handleLogin}
              disabled={pin.length !== 6}
              style={{
                width: '100%',
                padding: '10px',
                background: pin.length === 6 ? '#6b46c1' : '#ccc',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: pin.length === 6 ? 'pointer' : 'not-allowed'
              }}
            >
              Войти
            </button>
            <button
              onClick={() => setStep('select')}
              style={{ width: '100%', padding: '10px', marginTop: '16px', background: 'none', border: 'none', color: '#6b46c1' }}
            >
              Сменить сотрудника
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ maxWidth: '60%', margin: '0 auto' }}>
        <h2>Выберите сотрудника</h2>
        <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          {employees.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
              <div>Нет зарегистрированных сотрудников</div>
              <button
                onClick={() => setStep('register')}
                style={{ marginTop: '20px', padding: '10px 20px', background: '#6b46c1', color: 'white', border: 'none', borderRadius: '4px' }}
              >
                Зарегистрировать сотрудника
              </button>
            </div>
          ) : (
            employees.map(emp => (
              <div
                key={emp.id}
                onClick={() => {
                  setSelectedEmployee(emp);
                  setStep('login');
                  setPin('');
                }}
                style={{
                  padding: '16px', border: '1px solid #e0e0e0', borderRadius: '8px',
                  marginBottom: '12px', cursor: 'pointer'
                }}
              >
                <div style={{ fontWeight: 'bold' }}>{emp.name}</div>
                <div style={{ fontSize: '12px', color: '#666' }}>{emp.phone}</div>
                <div style={{ fontSize: '10px', color: emp.role === 'admin' ? '#e91e63' : '#999' }}>
                  {emp.role === 'admin' ? 'Администратор' : 'Сотрудник'}
                </div>
              </div>
            ))
          )}
          {employees.length === 0 && (
            <button
              onClick={() => setStep('register')}
              style={{
                width: '100%', padding: '10px', marginTop: '20px',
                border: '1px dashed #6b46c1', borderRadius: '8px',
                background: 'none', color: '#6b46c1'
              }}
            >
              ➕ Зарегистрировать сотрудника
            </button>
          )}
        </div>
      </div>
    </div>
  );
}