import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { authService, dataService } from './services/api';
import { User, Patient } from './types';
import { TopHeader } from './components/layout/TopHeader';
import { Sidebar } from './components/layout/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { PatientsPage } from './pages/PatientsPage';
import { StudiesPage } from './pages/StudiesPage';
import { ReportsPage } from './pages/ReportsPage';
import { ModelsPage } from './pages/ModelsPage';
import { AuditPage } from './pages/AuditPage';
import { SettingsPage } from './pages/SettingsPage';
import { LoginPage } from './pages/LoginPage';
import { ChestXRayModule } from './modules/chest/ChestXRayModule';
import { FractureModule } from './modules/fracture/FractureModule';
import { BrainMRIModule } from './modules/mri/BrainMRIModule';

export const AppContent: React.FC = () => {
  const location = useLocation();
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('medai_user');
    return saved ? JSON.parse(saved) : null;
  });



  useEffect(() => {
    if (localStorage.getItem('medai_token')) {
      authService.me().then(setUser).catch(() => setUser(null));

    }
  }, []);

  const handleLogout = async () => {
    await authService.logout();
    setUser(null);
    window.location.href = '/login';
  };

  const isLoginPage = location.pathname === '/login';

  if (!user && !isLoginPage) {
    return <Navigate to="/login" replace />;
  }

  if (isLoginPage) {
    return <LoginPage onLoginSuccess={setUser} />;
  }

  return (
    <div className="h-screen w-screen flex flex-col bg-[#070B14] overflow-hidden text-slate-100 font-sans">
      {/* Top Persistent Context Header */}
      <TopHeader
        user={user}
        onLogout={handleLogout}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Navigation */}
        <Sidebar />

        {/* Main Workstation Viewport */}
        <main className="flex-1 flex flex-col overflow-hidden bg-[#070B14]">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/chest-xray" element={<ChestXRayModule />} />
            <Route path="/fracture" element={<FractureModule />} />
            <Route path="/brain-mri" element={<BrainMRIModule />} />
            <Route path="/patients" element={<PatientsPage />} />
            <Route path="/studies" element={<StudiesPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/models" element={<ModelsPage />} />
            <Route path="/audit" element={<AuditPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
