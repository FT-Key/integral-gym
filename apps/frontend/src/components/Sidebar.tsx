import { NavLink } from 'react-router-dom';
import { useAuthStore } from '../store/authStore.ts';

const NAV_ITEMS = [
  { label: 'Dashboard', path: '/', icon: '📊', permission: 'dashboard_read' },
  { label: 'Clientes', path: '/clients', icon: '👥', permission: 'clients_read' },
  { label: 'Membresías', path: '/memberships', icon: '🏅', permission: 'memberships_read' },
  { label: 'Pagos', path: '/payments', icon: '💳', permission: 'payments_read' },
  { label: 'Asistencia', path: '/attendance', icon: '✅', permission: 'attendance_read' },
  { label: 'Productos', path: '/products', icon: '📦', permission: 'products_read' },
  { label: 'Proveedores', path: '/suppliers', icon: '🚚', permission: 'suppliers_read' },
  { label: 'Empleados', path: '/employees', icon: '👤', permission: 'employees_read' },
  { label: 'Reportes', path: '/reports', icon: '📈', permission: 'reports_read' },
  { label: 'Configuración', path: '/settings', icon: '⚙️', permission: 'settings_read' },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const user = useAuthStore((s) => s.user);

  const visibleItems = NAV_ITEMS.filter((item) => {
    if (!user) return false;
    if (user.role === 'SUPER_ADMIN') return true;
    return user.permissions.includes(item.permission);
  });

  return (
    <aside
      className={`flex flex-col border-r bg-white transition-all duration-200 ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      <div className="flex h-14 items-center justify-between border-b px-4">
        {!collapsed && <span className="text-lg font-bold">Integral Gym</span>}
        <button
          onClick={onToggle}
          className="rounded p-1 hover:bg-gray-100"
          aria-label={collapsed ? 'Expandir menú' : 'Colapsar menú'}
        >
          {collapsed ? '▶' : '◀'}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-2">
        {visibleItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                isActive
                  ? 'bg-primary-50 text-primary-700 font-medium border-r-2 border-primary-500'
                  : 'text-gray-700 hover:bg-gray-50'
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
