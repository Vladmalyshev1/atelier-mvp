// src/components/RegistrationScreen.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function RegistrationScreen() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState(1); // 1 = имя/телефон, 2 = PIN
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const navigate = useNavigate();

  const handleSubmitInfo = (e) => {
    e.preventDefault();
    if (!name || !phone) {
      alert('Заполните имя и телефон');
      return;
    }
    setStep(2);
  };

  const handleSetPin = (e) => {
    e.preventDefault();
    if (pin.length !== 6 || confirmPin.length !== 6) {
      alert('PIN должен содержать ровно 6 цифр');
      return;
    }
    if (pin !== confirmPin) {
      alert('PIN и подтверждение не совпадают');
      return;
    }

    const user = {
      id: Date.now().toString(),
      name,
      phone,
      pin,
      role: 'сотрудник', // по умолчанию не админ
    };

    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('hasRegistered', 'true');
    localStorage.setItem('isLoggedIn', 'true');

    navigate('/calendar');
  };

  if (step === 1) {
    return (
      <div style={{ padding: '20px', backgroundColor: '#f5f5f5', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', maxWidth: '400px', width: '100%' }}>
          <h2>Регистрация</h2>
          <p>Заполните данные для начала работы</p>
          <form onSubmit={handleSubmitInfo}>
            <div style={{ marginBottom: '12px' }}>
              <input
                type="text"
                placeholder="Ваше имя"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ width: '100%', padding: '10px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
              />
            </div>
            <div style={{ marginBottom: '16px' }}>
              <input
                type="tel"
                placeholder="Номер телефона"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={{ width: '100%', padding: '10px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
              />
            </div>
            <button
              type="submit"
              style={{ width: '100%', padding: '12px', background: '#6b46c1', color: 'white', border: 'none', borderRadius: '4px' }}
            >
              Продолжить
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', maxWidth: '400px', width: '100%' }}>
        <h2>Установите PIN</h2>
        <p>PIN должен содержать ровно 6 цифр</p>
        <form onSubmit={handleSetPin}>
          <input
            type="password"
            inputMode="numeric"
            maxLength="6"
            placeholder="●●●●●●"
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
            style={{
              width: '100%',
              padding: '12px',
              fontSize: '18px',
              marginBottom: '12px',
              border: '1px solid #e0e0e0',
              borderRadius: '4px',
              textAlign: 'center',
              letterSpacing: '8px'
            }}
          />
          <input
            type="password"
            inputMode="numeric"
            maxLength="6"
            placeholder="●●●●●● (подтвердите)"
            value={confirmPin}
            onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, ''))}
            style={{
              width: '100%',
              padding: '12px',
              fontSize: '18px',
              marginBottom: '16px',
              border: '1px solid #e0e0e0',
              borderRadius: '4px',
              textAlign: 'center',
              letterSpacing: '8px'
            }}
          />
          <button
            type="submit"
            style={{ width: '100%', padding: '12px', background: '#6b46c1', color: 'white', border: 'none', borderRadius: '4px' }}
          >
            Завершить регистрацию
          </button>
        </form>
      </div>
    </div>
  );
}