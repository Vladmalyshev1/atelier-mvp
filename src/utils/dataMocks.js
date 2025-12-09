// src/utils/dataMocks.js

export const mockFabrics = [
  { id: 1, name: 'Блэкаут бежевый', price_per_sqm: 1200, color: 'бежевый', type: 'блэкаут', image_url: '/fabric1.jpg' },
  { id: 2, name: 'Органза серая', price_per_sqm: 800, color: 'серый', type: 'органза', image_url: '/fabric2.jpg' },
  { id: 3, name: 'Портьерная бордовая', price_per_sqm: 1500, color: 'бордовый', type: 'портьера', image_url: '/fabric1.jpg' },
];

export const mockCornices = [
  { id: 1, name: 'Пластиковый карниз 2 м', price_per_meter: 600, image_url: '/cornice1.jpg' },
  { id: 2, name: 'Металлический карниз 2.5 м', price_per_meter: 1100, image_url: '/cornice2.jpg' },
];

export const mockClients = [
  { id: 1, full_name: 'Иванов Иван', phone: '+7 (999) 123-45-67', address: 'г. Москва, ул. Ленина, д. 10, кв. 5' },
  { id: 2, full_name: 'Петрова Анна', phone: '+7 (987) 654-32-10', address: 'г. Санкт-Петербург, Невский пр., 25' },
];

export const mockOrders = [
  {
    id: 1,
    client_id: 1,
    service_type: 'установка',
    address: 'г. Москва, ул. Ленина, д. 10, кв. 5',
    scheduled_date: '2025-12-15T10:00:00',
    status: 'подтверждён',
    total: 4850,
    fabric_id: 1,
    cornice_id: 1,
    width_cm: 200,
    height_cm: 250,
  },
];