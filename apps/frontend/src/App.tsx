import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore.ts';
import { PrivateRoute } from './components/PrivateRoute.tsx';
import { AppLayout } from './components/AppLayout.tsx';
import { LoginPage } from './pages/LoginPage.tsx';
import { UsersPage } from './pages/UsersPage.tsx';
import { RolesPage } from './pages/RolesPage.tsx';

function Dashboard() {
  return (
    <div className="p-8 text-center">
      <h1 className="text-2xl font-bold">Integral Gym</h1>
      <p className="mt-2 text-gray-600">Bienvenido al sistema</p>
    </div>
  );
}

function App() {
  const checkAuth = useAuthStore((s) => s.checkAuth);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        element={
          <PrivateRoute>
            <AppLayout />
          </PrivateRoute>
        }
      >
        <Route path="/" element={<Dashboard />} />
        <Route
          path="/users"
          element={
            <PrivateRoute requiredPermission="settings_read">
              <UsersPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/roles"
          element={
            <PrivateRoute requiredPermission="settings_admin">
              <RolesPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <div className="p-6">
              <h1 className="mb-4 text-2xl font-bold">Configuración</h1>
              <div className="space-y-2">
                <a href="/users" className="block rounded border p-3 hover:bg-gray-50">
                  <h3 className="font-medium">Usuarios</h3>
                  <p className="text-sm text-gray-600">Gestionar usuarios del sistema</p>
                </a>
                <a href="/roles" className="block rounded border p-3 hover:bg-gray-50">
                  <h3 className="font-medium">Roles y Permisos</h3>
                  <p className="text-sm text-gray-600">Configurar roles y permisos</p>
                </a>
              </div>
            </div>
          }
        />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
