// src/hooks/useMockApi.js

import { mockFabrics, mockCornices, mockClients, mockOrders } from '../utils/dataMocks';

const useMockApi = () => {
  const getFabricCatalog = (filters = {}) => {
    return mockFabrics.filter(f => {
      if (filters.color && f.color !== filters.color) return false;
      if (filters.type && f.type !== filters.type) return false;
      return true;
    });
  };

  const getCorniceCatalog = () => mockCornices;

  const calculateCost = ({ width_cm, height_cm, fabric_id, cornice_id }) => {
    const fabric = mockFabrics.find(f => f.id === fabric_id);
    const cornice = mockCornices.find(c => c.id === cornice_id);
    if (!fabric || !cornice) return { total: 0, breakdown: {} };
    const area = (width_cm / 100) * (height_cm / 100);
    const fabricCost = area * fabric.price_per_sqm;
    const corniceCost = cornice.price_per_meter * 2; // 2 метра карниза
    const total = Math.round(fabricCost + corniceCost);
    return { total, breakdown: { fabric: fabricCost, cornice: corniceCost } };
  };

  const saveOrder = (order) => {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const newOrder = { ...order, id: Date.now() };
    orders.push(newOrder);
    localStorage.setItem('orders', JSON.stringify(orders));
    return newOrder;
  };

  const getUpcomingVisits = (days = 7) => {
    const now = new Date();
    const future = new Date();
    future.setDate(now.getDate() + days);
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    return [...mockOrders, ...savedOrders].filter(o => {
      const date = new Date(o.scheduled_date);
      return date >= now && date <= future;
    });
  };

  const getClientById = (id) => mockClients.find(c => c.id == id) || null;

  const getClientOrders = (clientId) => {
    const saved = JSON.parse(localStorage.getItem('orders') || '[]');
    return [...mockOrders, ...saved].filter(o => o.client_id == clientId);
  };

  const savePhotoReport = ({ orderId, imageBase64, comment }) => {
    const reports = JSON.parse(localStorage.getItem('photoReports') || '[]');
    reports.push({ orderId, image: imageBase64, comment, timestamp: new Date().toISOString() });
    localStorage.setItem('photoReports', JSON.stringify(reports));
    return true;
  };

  return {
    getFabricCatalog,
    getCorniceCatalog,
    calculateCost,
    saveOrder,
    getUpcomingVisits,
    getClientById,
    getClientOrders,
    savePhotoReport,
  };
};

export default useMockApi;