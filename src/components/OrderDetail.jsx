// src/components/OrderDetail.jsx
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import LogoutButton from './LogoutButton';

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [client, setClient] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const found = orders.find(o => o.id == id);
    if (!found) {
      navigate('/calendar');
      return;
    }
    setOrder(found);

    const clients = JSON.parse(localStorage.getItem('clients') || '[]');
    const c = clients.find(cl => cl.id == found.client_id);
    setClient(c);
  }, [id, navigate]);

  if (!order) return <div style={{ padding: '20px' }}>Загрузка...</div>;

  const getStatusColor = (status) => {
    switch (status) {
      case 'не подтверждён': return '#ff4d4f';
      case 'подтверждён': return '#52c41a';
      case 'выполнено': return '#8c8c8c';
      default: return '#d9d9d9';
    }
  };

  const confirmOrder = () => {
    const updatedOrders = JSON.parse(localStorage.getItem('orders') || '[]').map(o =>
      o.id === order.id ? { ...o, status: 'подтверждён' } : o
    );
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    setOrder(prev => ({ ...prev, status: 'подтверждён' }));
    alert('Заказ подтверждён!');
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ maxWidth: '60%', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h1>Заказ #{order.id}</h1>
            <p style={{ color: '#666' }}>Подробная информация</p>
          </div>
          <LogoutButton />
        </div>

        <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <div style={{ marginBottom: '24px' }}>
            <h3>Клиент</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: '#f9f9f9', borderRadius: '6px' }}>
              <div>
                <div style={{ fontWeight: 'bold' }}>{order.client_full_name || '—'}</div>
                <div style={{ fontSize: '12px', color: '#666' }}>📞 {order.phone || '—'}</div>
                <div style={{ fontSize: '12px', color: '#666' }}>📍 {order.address || '—'}</div>
              </div>
              {client ? (
                <button
                  onClick={() => navigate(`/client/${client.id}`)}
                  style={{
                    padding: '8px 16px',
                    background: '#6b46c1',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Карточка клиента
                </button>
              ) : (
                <span style={{ color: '#999', fontSize: '12px' }}>Клиент не найден</span>
              )}
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <h3>Услуга</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div><div style={{ fontSize: '12px', color: '#666' }}>Тип</div><div>{order.service_type || '—'}</div></div>
              <div><div style={{ fontSize: '12px', color: '#666' }}>Дата</div><div>{new Date(order.scheduled_date).toLocaleString('ru-RU')}</div></div>
              <div><div style={{ fontSize: '12px', color: '#666' }}>Стоимость</div><div>{(order.total || 0).toLocaleString()} ₽</div></div>
              <div><div style={{ fontSize: '12px', color: '#666' }}>Статус</div><div>{order.status || '—'}</div></div>
            </div>
          </div>

          {order.notes && (
            <div style={{ marginBottom: '24px' }}>
              <h3>Примечания</h3>
              <div style={{ padding: '12px', background: '#f9f9f9', borderRadius: '6px' }}>{order.notes}</div>
            </div>
          )}

          <div style={{ display: 'flex', gap: '12px' }}>
            {order.status === 'не подтверждён' && (
              <button
                onClick={confirmOrder}
                style={{
                  flex: 1,
                  padding: '10px',
                  background: '#52c41a',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Подтвердить
              </button>
            )}
            <button
              onClick={() => navigate(`/photo-report/${order.id}`)}
              style={{
                flex: 1,
                padding: '10px',
                background: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Фотоотчёт
            </button>
          </div>
        </div>

        <div style={{ marginTop: '20px' }}>
          <button
            onClick={() => navigate('/calendar')}
            style={{ padding: '10px', background: 'none', border: 'none', color: '#6b46c1', cursor: 'pointer' }}
          >
            ← Назад
          </button>
        </div>
      </div>
    </div>
  );
}