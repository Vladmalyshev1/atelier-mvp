// src/components/CalendarScreen.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LogoutButton from './LogoutButton';

export default function CalendarScreen() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    setOrders(savedOrders);
  }, []);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = [];
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let day = 1; day <= daysInMonth; day++) days.push(new Date(year, month, day));
    return days;
  };

  const formatDate = (date) => date.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });

  const getOrdersForDate = (date) => {
    const targetDate = formatDate(date);
    return orders.filter(o => formatDate(new Date(o.scheduled_date)) === targetDate);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'не подтверждён': return '#ff4d4f';
      case 'подтверждён': return '#52c41a';
      case 'выполнено': return '#8c8c8c';
      default: return '#d9d9d9';
    }
  };

  const handleDateClick = (date) => {
    if (date) setSelectedDate(date);
  };

  const filteredOrders = getOrdersForDate(selectedDate);
  const stats = {
    total: orders.length,
    confirmed: orders.filter(o => o.status === 'подтверждён').length,
    notConfirmed: orders.filter(o => o.status === 'не подтверждён').length,
  };

  const currentEmployee = JSON.parse(localStorage.getItem('currentEmployee') || '{}');

  return (
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ maxWidth: '60%', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <h1>Календарь</h1>
            {currentEmployee.role === 'admin' && (
              <button
                onClick={() => navigate('/admin')}
                style={{
                  padding: '6px 12px',
                  background: '#6b46c1',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '12px',
                  whiteSpace: 'nowrap'
                }}
              >
                Панель администратора
              </button>
            )}
          </div>
          <LogoutButton />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          {/* Календарь */}
          <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3>Календарь</h3>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))} style={{ background: 'none', border: 'none', fontSize: '20px' }}>&lt;</button>
              <span style={{ fontWeight: 'bold' }}>{currentDate.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' })}</span>
              <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))} style={{ background: 'none', border: 'none', fontSize: '20px' }}>&gt;</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '16px' }}>
              {['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'].map(day => (
                <div key={day} style={{ textAlign: 'center', fontWeight: 'bold', padding: '8px' }}>{day}</div>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
              {getDaysInMonth(currentDate).map((day, index) => (
                <div
                  key={index}
                  onClick={() => day && handleDateClick(day)}
                  style={{
                    height: '60px',
                    border: '1px solid #e0e0e0',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    backgroundColor: day && day.toDateString() === selectedDate.toDateString() ? '#6b46c1' : 'white',
                    color: day && day.toDateString() === selectedDate.toDateString() ? 'white' : 'black',
                    position: 'relative'
                  }}
                >
                  {day && day.getDate()}
                  {day && getOrdersForDate(day).length > 0 && (
                    <div style={{
                      position: 'absolute',
                      bottom: '4px',
                      left: '4px',
                      right: '4px',
                      height: '4px',
                      borderRadius: '2px',
                      backgroundColor: getStatusColor(getOrdersForDate(day)[0].status)
                    }}></div>
                  )}
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', marginTop: '16px', gap: '16px' }}>
              {['не подтверждён', 'подтверждён', 'выполнено'].map((status, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: getStatusColor(status) }}></div>
                  <span style={{ fontSize: '12px' }}>{status}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Заказы */}
          <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3>Заказы на {formatDate(selectedDate)}</h3>
              <span style={{ background: '#f0f0f0', padding: '4px 8px', borderRadius: '12px', fontSize: '12px' }}>{filteredOrders.length}</span>
            </div>
            {filteredOrders.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>📅</div>
                <p>На эту дату заказов нет</p>
                <button
                  onClick={() => {
                    const selectedDateStr = formatDate(selectedDate);
                    navigate(`/order/new?date=${selectedDateStr}`);
                  }}
                  style={{ marginTop: '16px', padding: '8px 16px', background: '#6b46c1', color: 'white', border: 'none', borderRadius: '4px' }}
                >
                  + Новый заказ
                </button>
              </div>
            ) : (
              filteredOrders.map(order => (
                <div
                  key={order.id}
                  onClick={() => navigate(`/order/${order.id}`)}
                  style={{
                    border: '1px solid #e0e0e0',
                    borderRadius: '8px',
                    padding: '16px',
                    marginBottom: '16px',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: getStatusColor(order.status) }}></div>
                      <span>{order.client_full_name || '—'}</span>
                    </div>
                    <span style={{ color: '#999', fontSize: '12px' }}>{order.status}</span>
                  </div>
                  <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>📞 {order.phone || '—'}</div>
                  <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>📍 {order.address || '—'}</div>
                  <div style={{ fontSize: '12px', color: '#666' }}>{order.service_type || '—'}</div>
                </div>
              ))
            )}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginTop: '20px' }}>
          {[
            { label: 'Всего заказов', value: stats.total, color: 'black' },
            { label: 'Подтверждено', value: stats.confirmed, color: '#52c41a' },
            { label: 'Не подтверждено', value: stats.notConfirmed, color: '#ff4d4f' }
          ].map((item, i) => (
            <div key={i} style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
              <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>{item.label}</div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: item.color }}>{item.value}</div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => navigate('/order/new')}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          background: '#6b46c1',
          color: 'white',
          fontSize: '24px',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          cursor: 'pointer'
        }}
      >
        +
      </button>
    </div>
  );
}