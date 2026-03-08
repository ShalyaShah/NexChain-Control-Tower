import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { Dashboard } from './pages/Dashboard';
import { Procurement } from './pages/Procurement';
import { OrderCreation } from './pages/OrderCreation';
import { RoutePlanning } from './pages/RoutePlanning';
import { ShipmentTracking } from './pages/ShipmentTracking';
import { OperationsTower } from './pages/OperationsTower';
import { Compliance } from './pages/Compliance';
import { Settings } from './pages/Settings';
import { Login } from './pages/Login';
import { Assistant } from './components/Assistant';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState('client');
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogin = (role: string) => {
    setUserRole(role);
    setIsAuthenticated(true);
    setActiveTab(role === 'internal' ? 'operations-tower' : 'dashboard');
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} userRole={userRole} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar userRole={userRole} />
        <main className="flex-1 overflow-y-auto p-6">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'procurement' && <Procurement />}
          {activeTab === 'order-creation' && <OrderCreation />}
          {activeTab === 'route-planning' && <RoutePlanning />}
          {activeTab === 'shipment-tracking' && <ShipmentTracking />}
          {activeTab === 'operations-tower' && <OperationsTower />}
          {activeTab === 'compliance' && <Compliance />}
          {activeTab === 'settings' && <Settings />}
        </main>
      </div>
      <Assistant />
    </div>
  );
}
