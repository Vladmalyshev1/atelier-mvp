// src/components/ClientCard.jsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import LogoutButton from './LogoutButton';

export default function ClientCard() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [client, setClient] = useState(null);
  const [orders, setOrders] = useState([]);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    const clients = JSON.parse(localStorage.getItem('clients') || '[]');
    const found = clients.find(c => c.id == id);
    if (found) {
      setClient(found);
      setNotes(found.notes || '');
    }

    if (found) {
      const allOrders = JSON.parse(localStorage.getItem('orders') || '[]');
      const clientOrders = allOrders.filter(o => o.client_id == found.id);
      setOrders(clientOrders);
    }
  }, [id]);

  const handleNotesChange = (e) => {
    const value = e.target.value;
    setNotes(value);
    // Сохраняем заметки в localStorage
    const clients = JSON.parse(localStorage.getItem('clients') || '[]');
    const updated = clients.map(c => c.id === id ? { ...c, notes: value } : c);
    localStorage.setItem('clients', JSON.stringify(updated));
  };

  if (!client) return <div style={{ padding: '20px' }}>Клиент не найден</div>;

  return (
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ maxWidth: '60%', margin: '0 auto' }}>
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
          <div>
            <h1>{client.full_name}</h1>
            <p style={{ color: '#666', fontSize: '12px' }}>Карточка клиента</p>
          </div>
          <LogoutButton />
        </div>

        <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <p><strong>Телефон:</strong> {client.phone}</p>
          <p><strong>Адрес:</strong> {client.address}</p>

          <div style={{ marginTop: '16px' }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '6px' }}>Заметки</label>
            <textarea
              value={notes}
              onChange={handleNotesChange}
              onBlur={handleNotesChange} // сохраняем при потере фокуса
              placeholder="Добавьте заметки о клиенте"
              style={{ width: '100%', height: '80px', padding: '8px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
            />
          </div>

          <h3 style={{ marginTop: '24px' }}>История заказов</h3>
          {orders.length === 0 ? (
            <p>Нет заказов</p>
          ) : (
            orders.map(o => (
              <div key={o.id} style={{ padding: '12px', borderBottom: '1px solid #eee', marginBottom: '12px' }}>
                <div style={{ fontWeight: 'bold' }}>
                  {new Date(o.scheduled_date).toLocaleDateString()} — {o.service_type}
                </div>
                <div>Итого: {o.total} ₽, статус: {o.status}</div>

                {/* Состав заказа */}
                {o.fabric_ids?.length > 0 && (
                  <div style={{ fontSize: '12px', color: '#666', marginTop: '6px' }}>
                    <strong>Ткани:</strong> {o.fabric_ids.map(id => {
                      const fabrics = JSON.parse(localStorage.getItem('selectedMaterials') || '{}').fabrics || [];
                      const f = fabrics.find(f => f.id == id);
                      return f ? `${f.name} (${f.price_per_sqm} ₽/м²)` : `ID ${id}`;
                    }).join(', ')}
                  </div>
                )}
                {o.cornice_ids?.length > 0 && (
                  <div style={{ fontSize: '12px', color: '#666' }}>
                    <strong>Карнизы:</strong> {o.cornice_ids.map(id => {
                      const cornices = JSON.parse(localStorage.getItem('selectedMaterials') || '{}').cornices || [];
                      const c = cornices.find(c => c.id == id);
                      return c ? `${c.name} (${c.price_per_meter} ₽/м)` : `ID ${id}`;
                    }).join(', ')}
                  </div>
                )}
                {(o.width_cm || o.height_cm) && (
                  <div style={{ fontSize: '12px', color: '#666' }}>
                    <strong>Размеры окна:</strong> {o.width_cm} см × {o.height_cm} см
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}