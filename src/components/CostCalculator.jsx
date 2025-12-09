// src/components/CostCalculator.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LogoutButton from './LogoutButton';

export default function CostCalculator() {
  const [width, setWidth] = useState(200);
  const [height, setHeight] = useState(250);
  const [fabricPrice, setFabricPrice] = useState(2850);
  const [cornicePrice, setCornicePrice] = useState(1500);
  const [workPrice, setWorkPrice] = useState(3000);
  const [extraPrice, setExtraPrice] = useState(500);
  const [total, setTotal] = useState(0);
  const [area, setArea] = useState(0);
  const navigate = useNavigate();

  // Автоматическая подгрузка выбранных материалов
  useEffect(() => {
    const materials = JSON.parse(localStorage.getItem('selectedMaterials') || '{}');
    if (materials.fabrics?.[0]?.price_per_sqm) {
      setFabricPrice(materials.fabrics[0].price_per_sqm);
    }
    if (materials.cornices?.[0]?.price_per_meter) {
      setCornicePrice(materials.cornices[0].price_per_meter);
    }
  }, []);

  const calculate = () => {
    const areaM2 = (width / 100) * (height / 100);
    const fabricCost = areaM2 * fabricPrice;
    const totalCost = Math.round(fabricCost + cornicePrice + workPrice + extraPrice);
    setArea(areaM2);
    setTotal(totalCost);
  };

  const handleSave = () => {
    if (total === 0) {
      alert('Сначала рассчитайте стоимость');
      return;
    }

    const materials = JSON.parse(localStorage.getItem('selectedMaterials') || '{}');
    const updatedOrder = {
      ...JSON.parse(localStorage.getItem('currentOrder') || '{}'),
      width_cm: width,
      height_cm: height,
      fabric_id: materials.fabrics?.[0]?.id || null,
      cornice_id: materials.cornices?.[0]?.id || null,
      fabric_price: fabricPrice,
      cornice_price: cornicePrice,
      work_price: workPrice,
      extra_price: extraPrice,
      total_cost: total,
      calculated_at: new Date().toISOString(),
    };

    localStorage.setItem('currentOrder', JSON.stringify(updatedOrder));
    alert('Расчёт сохранён!');
    navigate('/order/new');
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ maxWidth: '60%', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h1>Калькулятор стоимости</h1>
          <LogoutButton />
        </div>

        <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <div style={{ marginBottom: '20px' }}>
            <h3>Размеры окна</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px' }}>Ширина (см)</label>
                <input
                  type="number"
                  value={width}
                  onChange={(e) => setWidth(Number(e.target.value))}
                  placeholder="например, 200"
                  style={{ width: '100%', padding: '8px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px' }}>Высота (см)</label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  placeholder="например, 250"
                  style={{ width: '100%', padding: '8px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
                />
              </div>
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <h3>Стоимость</h3>
            <div style={{ marginBottom: '8px' }}>
              <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px' }}>Цена ткани за м² (₽)</label>
              <input
                type="number"
                value={fabricPrice}
                onChange={(e) => setFabricPrice(Number(e.target.value))}
                placeholder="например, 2850"
                style={{ width: '100%', padding: '8px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
              />
            </div>
            <div style={{ marginBottom: '8px' }}>
              <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px' }}>Стоимость карниза (₽)</label>
              <input
                type="number"
                value={cornicePrice}
                onChange={(e) => setCornicePrice(Number(e.target.value))}
                placeholder="например, 1500"
                style={{ width: '100%', padding: '8px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
              />
            </div>
            <div style={{ marginBottom: '8px' }}>
              <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px' }}>Стоимость работ (₽)</label>
              <input
                type="number"
                value={workPrice}
                onChange={(e) => setWorkPrice(Number(e.target.value))}
                placeholder="например, 3000"
                style={{ width: '100%', padding: '8px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
              />
            </div>
            <div style={{ marginBottom: '8px' }}>
              <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px' }}>Дополнительные расходы (₽)</label>
              <input
                type="number"
                value={extraPrice}
                onChange={(e) => setExtraPrice(Number(e.target.value))}
                placeholder="например, 500"
                style={{ width: '100%', padding: '8px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <button
              onClick={calculate}
              style={{
                width: '100%',
                padding: '10px',
                background: '#6b46c1',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Рассчитать стоимость
            </button>
          </div>

          {total > 0 && (
            <div style={{
              backgroundColor: '#e8f5e9',
              borderRadius: '8px',
              padding: '16px',
              marginBottom: '20px',
              border: '1px solid #81c784'
            }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2e7d32', marginBottom: '8px' }}>
                Итого: {total.toLocaleString()} ₽
              </div>
              <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>
                Площадь: {area.toFixed(2)} м²
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span>Ткань:</span>
                <span>{fabricPrice} ₽</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span>Карниз:</span>
                <span>{cornicePrice} ₽</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span>Работа:</span>
                <span>{workPrice} ₽</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Дополнительно:</span>
                <span>{extraPrice} ₽</span>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => navigate('/order/new')}
              style={{
                flex: 1,
                padding: '8px',
                border: '1px solid #e0e0e0',
                borderRadius: '4px',
                background: 'white',
                cursor: 'pointer'
              }}
            >
              Отмена
            </button>
            <button
              onClick={handleSave}
              style={{
                flex: 1,
                padding: '8px',
                background: '#6b46c1',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Сохранить расчёт
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}