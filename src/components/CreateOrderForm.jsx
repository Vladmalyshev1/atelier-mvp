// src/components/CreateOrderForm.jsx
import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { suggestAddress } from '../utils/yandexAutocomplete';
import LogoutButton from './LogoutButton';

export default function CreateOrderForm() {
  const [formData, setFormData] = useState({
    full_name: '',
    phone: '',
    address: '',
    service_type: 'замер',
    visit_date: '',
    visit_time: '',
    notes: '',
  });
  const [suggestions, setSuggestions] = useState([]);
  const [selectedMaterials, setSelectedMaterials] = useState({ fabrics: [], cornices: [] });
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const dateParam = searchParams.get('date');
  
  useEffect(() => {
    const savedOrder = JSON.parse(localStorage.getItem('currentOrder') || '{}');
    if (savedOrder.client_full_name) {
      setFormData({
        full_name: savedOrder.client_full_name,
        phone: savedOrder.phone,
        address: savedOrder.address,
        service_type: savedOrder.service_type,
        visit_date: dateParam || savedOrder.visit_date,
        visit_time: savedOrder.visit_time,
        notes: savedOrder.notes,
      });
    }

    const savedMaterials = JSON.parse(localStorage.getItem('selectedMaterials') || '{}');
    setSelectedMaterials({
      fabrics: savedMaterials.fabrics || [],
      cornices: savedMaterials.cornices || [],
    });
  }, [searchParams]);

  const handleAddressChange = async (e) => {
    const value = e.target.value;
    setFormData({ ...formData, address: value });
    if (value.length > 3) {
      const res = await suggestAddress(value);
      setSuggestions(res);
    } else {
      setSuggestions([]);
    }
  };

  const selectSuggestion = (addr) => {
    setFormData({ ...formData, address: addr });
    setSuggestions([]);
  };

  const handleSubmit = () => {
    if (!formData.full_name || !formData.phone || !formData.address || !formData.visit_date) {
      alert('Заполните обязательные поля');
      return;
    }

    let clients = JSON.parse(localStorage.getItem('clients') || '[]');
    let client = clients.find(c => c.phone === formData.phone);
    if (!client) {
      client = {
        id: Date.now().toString(),
        full_name: formData.full_name,
        phone: formData.phone,
        address: formData.address,
        notes: '',
        created_at: new Date().toISOString(),
      };
      clients.push(client);
      localStorage.setItem('clients', JSON.stringify(clients));
    }

    const currentOrder = JSON.parse(localStorage.getItem('currentOrder') || '{}');
    const order = {
      id: Date.now().toString(),
      client_id: client.id,
      client_full_name: client.full_name,
      phone: client.phone,
      address: client.address,
      service_type: formData.service_type,
      scheduled_date: `${formData.visit_date}T${formData.visit_time || '10:00'}:00`,
      status: 'не подтверждён',
      total: currentOrder.total_cost || 0,
      fabric_ids: selectedMaterials.fabrics.map(f => f.id) || [],
      cornice_ids: selectedMaterials.cornices.map(c => c.id) || [],
      notes: formData.notes,
      created_at: new Date().toISOString(),
    };

    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    localStorage.removeItem('currentOrder');
    localStorage.removeItem('selectedMaterials');

    alert('Заказ создан!');
    navigate('/calendar');
  };

  const openCatalog = () => {
    const currentOrder = {
      client_full_name: formData.full_name,
      phone: formData.phone,
      address: formData.address,
      service_type: formData.service_type,
      visit_date: formData.visit_date,
      visit_time: formData.visit_time,
      notes: formData.notes,
    };
    localStorage.setItem('currentOrder', JSON.stringify(currentOrder));
    localStorage.setItem('selectedMaterials', JSON.stringify(selectedMaterials));
    navigate('/catalog');
  };

  const openCalculator = () => {
    const currentOrder = {
      client_full_name: formData.full_name,
      phone: formData.phone,
      address: formData.address,
      service_type: formData.service_type,
      visit_date: formData.visit_date,
      visit_time: formData.visit_time,
      notes: formData.notes,
    };
    localStorage.setItem('currentOrder', JSON.stringify(currentOrder));
    localStorage.setItem('selectedMaterials', JSON.stringify(selectedMaterials));
    navigate('/calculator');
  };
  const [phone, setPhone] = useState('');

  const formatPhone = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 1) return digits;
    if (digits.length <= 4) return `+7(${digits.slice(1)}`;
    if (digits.length <= 7) return `+7(${digits.slice(1, 4)})${digits.slice(4)}`;
    return `+7(${digits.slice(1, 4)})${digits.slice(4, 7)}-${digits.slice(7, 9)}-${digits.slice(9, 11)}`;
  };
  return (
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ maxWidth: '60%', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h1>Новый заказ</h1>
            <p style={{ color: '#666' }}>Создайте новый заказ клиента</p>
          </div>
          <LogoutButton />
        </div>

        <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <div style={{ marginBottom: '20px' }}>
            <h3>Информация о клиенте</h3>
            <div style={{ marginBottom: '16px' }}>
              <input
                placeholder="ФИО клиента"
                value={formData.full_name}
                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                style={{ width: '100%', padding: '10px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
              />
            </div>
            <div style={{ marginBottom: '16px' }}>
              <input
                placeholder="+7 (999) 123-45-67"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: formatPhone(e.target.value) })}
                style={{ width: '100%', padding: '10px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
              />
            </div>
            <div style={{ position: 'relative' }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  placeholder="Адрес клиента"
                  value={formData.address}
                  onChange={handleAddressChange}
                  style={{ flex: 1, padding: '10px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
                />
                <button
                  onClick={() => {
                    if (formData.address) {
                      const encoded = encodeURIComponent(formData.address);
                      window.open(`https://yandex.ru/maps/?text=${encoded}`, '_blank');
                    } else {
                      alert('Введите адрес');
                    }
                  }}
                  style={{ padding: '10px', border: '1px solid #e0e0e0', borderRadius: '4px', background: '#f5f5f5' }}
                >
                  📍 Карта
                </button>
              </div>
              {suggestions.length > 0 && (
                <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, border: '1px solid #e0e0e0', borderRadius: '4px', background: 'white', zIndex: 100 }}>
                  {suggestions.map((s, i) => (
                    <div
                      key={i}
                      onClick={() => selectSuggestion(s.value)}
                      style={{ padding: '8px', cursor: 'pointer', borderBottom: '1px solid #eee' }}
                    >
                      {s.label}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <h3>Услуга</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              {['замер', 'пошив', 'установка', 'ремонт'].map(type => (
                <button
                  key={type}
                  onClick={() => setFormData({ ...formData, service_type: type })}
                  style={{
                    padding: '10px',
                    border: '1px solid #e0e0e0',
                    borderRadius: '4px',
                    background: formData.service_type === type ? '#6b46c1' : 'white',
                    color: formData.service_type === type ? 'white' : 'black',
                    cursor: 'pointer'
                  }}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              <div>
                <input
                  type="date"
                  value={formData.visit_date}
                  onChange={(e) => setFormData({ ...formData, visit_date: e.target.value })}
                  style={{ width: '100%', padding: '10px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
                />
              </div>
              <div>
                <input
                  type="time"
                  value={formData.visit_time}
                  onChange={(e) => setFormData({ ...formData, visit_time: e.target.value })}
                  style={{ width: '100%', padding: '10px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
                />
              </div>
            </div>
            <textarea
              placeholder="Примечания"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              style={{ width: '100%', padding: '10px', border: '1px solid #e0e0e0', borderRadius: '4px', height: '80px' }}
            />
          </div>

          {(selectedMaterials.fabrics.length > 0 || selectedMaterials.cornices.length > 0) && (
            <div style={{ marginBottom: '16px', padding: '12px', background: '#f0f0f0', borderRadius: '6px' }}>
              {selectedMaterials.fabrics.length > 0 && (
                <div style={{ marginBottom: '8px' }}>
                  <div style={{ fontSize: '12px', fontWeight: 'bold' }}>Ткани:</div>
                  {selectedMaterials.fabrics.map(f => <div key={f.id} style={{ fontSize: '12px' }}>• {f.name}</div>)}
                </div>
              )}
              {selectedMaterials.cornices.length > 0 && (
                <div>
                  <div style={{ fontSize: '12px', fontWeight: 'bold' }}>Карнизы:</div>
                  {selectedMaterials.cornices.map(c => <div key={c.id} style={{ fontSize: '12px' }}>• {c.name}</div>)}
                </div>
              )}
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button
              onClick={openCatalog}
              style={{
                padding: '10px',
                border: '1px solid #e0e0e0',
                borderRadius: '4px',
                background: 'white',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer'
              }}
            >
              🗂️ Каталог материалов
            </button>

            <button
              onClick={openCalculator}
              style={{
                padding: '10px',
                border: '1px solid #e0e0e0',
                borderRadius: '4px',
                background: 'white',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer'
              }}
            >
              🧮 Рассчитать стоимость
            </button>

            <div style={{ display: 'flex', gap: '16px' }}>
              <button
                onClick={() => navigate('/calendar')}
                style={{
                  flex: 1,
                  padding: '10px',
                  border: '1px solid #e0e0e0',
                  borderRadius: '4px',
                  background: 'white',
                  cursor: 'pointer'
                }}
              >
                Отмена
              </button>
              <button
                onClick={handleSubmit}
                style={{
                  flex: 1,
                  padding: '10px',
                  border: 'none',
                  borderRadius: '4px',
                  background: '#6b46c1',
                  color: 'white',
                  cursor: 'pointer'
                }}
              >
                Создать заказ
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}