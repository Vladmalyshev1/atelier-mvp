// src/components/FabricCatalog.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useMockApi from '../hooks/useMockApi';
import LogoutButton from './LogoutButton';

export default function FabricCatalog() {
  const [activeTab, setActiveTab] = useState('fabrics');
  const [fabrics, setFabrics] = useState([]);
  const [cornices, setCornices] = useState([]);
  const [filters, setFilters] = useState({ color: '', type: '' });
  const [selectedFabricId, setSelectedFabricId] = useState(null);
  const [selectedCorniceId, setSelectedCorniceId] = useState(null);
  const api = useMockApi();
  const navigate = useNavigate();

  useEffect(() => {
    setFabrics(api.getFabricCatalog(filters));
    setCornices(api.getCorniceCatalog());

    const saved = JSON.parse(localStorage.getItem('selectedMaterials') || '{}');
    if (saved.fabrics?.[0]?.id) {
      setSelectedFabricId(saved.fabrics[0].id);
    }
    if (saved.cornices?.[0]?.id) {
      setSelectedCorniceId(saved.cornices[0].id);
    }
  }, [filters]);

  const handleSelect = (item, type) => {
    if (type === 'fabric') {
      setSelectedFabricId(item.id);
    } else {
      setSelectedCorniceId(item.id);
    }

    const saved = JSON.parse(localStorage.getItem('selectedMaterials') || '{}');
    const materials = {
      fabrics: type === 'fabric' ? [item] : saved.fabrics || [],
      cornices: type === 'cornice' ? [item] : saved.cornices || [],
    };
    localStorage.setItem('selectedMaterials', JSON.stringify(materials));
  };

  const handleBack = () => {
    navigate('/order/new');
  };

  const handleDone = () => {
    navigate('/calculator');
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ maxWidth: '60%', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h1>Каталог материалов</h1>
          <LogoutButton />
        </div>

        <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
            <button
              onClick={() => setActiveTab('fabrics')}
              style={{
                flex: 1,
                padding: '8px',
                background: activeTab === 'fabrics' ? '#6b46c1' : '#f5f5f5',
                color: activeTab === 'fabrics' ? 'white' : 'black',
                border: 'none',
                borderRadius: '4px'
              }}
            >
              Ткани
            </button>
            <button
              onClick={() => setActiveTab('cornices')}
              style={{
                flex: 1,
                padding: '8px',
                background: activeTab === 'cornices' ? '#6b46c1' : '#f5f5f5',
                color: activeTab === 'cornices' ? 'white' : 'black',
                border: 'none',
                borderRadius: '4px'
              }}
            >
              Карнизы
            </button>
          </div>

          {activeTab === 'fabrics' && (
            <>
              <div style={{ marginBottom: '12px' }}>
                <input
                  placeholder="Цвет"
                  value={filters.color}
                  onChange={(e) => setFilters({ ...filters, color: e.target.value })}
                  style={{ width: '100%', padding: '8px', marginBottom: '8px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
                />
                <input
                  placeholder="Тип (блэкаут, органза...)"
                  value={filters.type}
                  onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                  style={{ width: '100%', padding: '8px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '16px' }}>
                {fabrics.map(f => (
                  <div
                    key={f.id}
                    onClick={() => handleSelect(f, 'fabric')}
                    style={{
                      border: selectedFabricId === f.id ? '2px solid #6b46c1' : '1px solid #ddd',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      textAlign: 'center',
                      padding: '12px',
                      position: 'relative'
                    }}
                  >
                    <div style={{
                      height: '60px',
                      background: f.color || '#f0f0f0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#333',
                      fontWeight: 'bold',
                      fontSize: '12px'
                    }}>
                      {f.name}
                    </div>
                    <div style={{ marginTop: '8px', fontSize: '12px' }}>
                      {f.price_per_sqm.toLocaleString()} ₽/м²
                    </div>
                    <div style={{ fontSize: '10px', color: '#666', marginTop: '4px' }}>
                      {f.type}
                    </div>
                    {selectedFabricId === f.id && (
                      <div style={{
                        position: 'absolute',
                        top: '8px',
                        right: '8px',
                        width: '20px',
                        height: '20px',
                        background: '#6b46c1',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '12px',
                        fontWeight: 'bold'
                      }}>
                        ✓
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'cornices' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '16px' }}>
              {cornices.map(c => (
                <div
                  key={c.id}
                  onClick={() => handleSelect(c, 'cornice')}
                  style={{
                    border: selectedCorniceId === c.id ? '2px solid #6b46c1' : '1px solid #ddd',
                    borderRadius: '8px',
                    padding: '12px',
                    cursor: 'pointer',
                    textAlign: 'center',
                    position: 'relative'
                  }}
                >
                  <div style={{ fontWeight: 'bold', fontSize: '12px' }}>{c.name}</div>
                  <div style={{ marginTop: '8px', fontSize: '12px' }}>
                    {c.price_per_meter.toLocaleString()} ₽/м
                  </div>
                  {selectedCorniceId === c.id && (
                    <div style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                      width: '20px',
                      height: '20px',
                      background: '#6b46c1',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}>
                      ✓
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ marginTop: '20px', display: 'flex', gap: '12px' }}>
          <button
            onClick={handleBack}
            style={{
              flex: 1,
              padding: '10px',
              border: '1px solid #e0e0e0',
              borderRadius: '4px',
              background: 'white',
              cursor: 'pointer'
            }}
          >
            ← Назад к заказу
          </button>
          <button
            onClick={handleDone}
            style={{
              flex: 1,
              padding: '10px',
              background: '#6b46c1',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Готово → Расчёт
          </button>
        </div>
      </div>
    </div>
  );
}