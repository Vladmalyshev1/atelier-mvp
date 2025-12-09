// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AuthScreen from './components/AuthScreen';
import CalendarScreen from './components/CalendarScreen';
import CreateOrderForm from './components/CreateOrderForm';
import FabricCatalog from './components/FabricCatalog';
import CostCalculator from './components/CostCalculator';
import ClientCard from './components/ClientCard';
import PhotoReportScreen from './components/PhotoReportScreen';
import AdminPanel from './components/AdminPanel';
import AdminRegisterScreen from './components/AdminRegisterScreen';
import OrderDetail from './components/OrderDetail'; // ← добавлен импорт

const RequireAuth = ({ children }) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const hasEmployee = !!localStorage.getItem('currentEmployee');
  return (isLoggedIn && hasEmployee) ? children : <Navigate to="/" />;
};

const RequireAdmin = ({ children }) => {
  const emp = JSON.parse(localStorage.getItem('currentEmployee') || '{}');
  return emp.role === 'admin' ? children : <Navigate to="/calendar" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AuthScreen />} />
        <Route path="/calendar" element={<RequireAuth><CalendarScreen /></RequireAuth>} />
        <Route path="/order/new" element={<RequireAuth><CreateOrderForm /></RequireAuth>} />
        <Route path="/order/:id" element={<RequireAuth><OrderDetail /></RequireAuth>} /> {/* ← добавлен маршрут */}
        <Route path="/catalog" element={<RequireAuth><FabricCatalog /></RequireAuth>} />
        <Route path="/calculator" element={<RequireAuth><CostCalculator /></RequireAuth>} />
        <Route path="/client/:id" element={<RequireAuth><ClientCard /></RequireAuth>} />
        <Route path="/photo-report/:orderId" element={<RequireAuth><PhotoReportScreen /></RequireAuth>} />
        <Route path="/admin" element={<RequireAuth><RequireAdmin><AdminPanel /></RequireAdmin></RequireAuth>} />
        <Route path="/admin/register" element={<RequireAuth><RequireAdmin><AdminRegisterScreen /></RequireAdmin></RequireAuth>} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;