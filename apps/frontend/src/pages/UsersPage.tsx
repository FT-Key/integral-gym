import { useState, useEffect } from 'react';
import { api } from '../lib/api.ts';
import { useAuthStore } from '../store/authStore.ts';

interface User {
  id: string;
  email: string;
  username: string;
  fullName: string;
  role: string;
  isActive: boolean;
  deletedAt: string | null;
  createdAt: string;
}

const ROLES = ['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'RECEPTIONIST', 'TRAINER'] as const;

export function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState<string | null>(null);
  const [editRole, setEditRole] = useState<string>('');
  const currentUser = useAuthStore((s) => s.user);

  const fetchUsers = async () => {
    const res = await api.get<User[]>('/users');
    if (res.success && res.data) {
      setUsers(res.data);
    }
    setLoading(false);
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleRoleChange = async (userId: string) => {
    await api.put(`/users/${userId}`, { role: editRole });
    setEditingUser(null);
    fetchUsers();
  };

  if (loading) return <div className="p-4">Cargando...</div>;

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Usuarios</h1>
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 font-medium">Nombre</th>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Usuario</th>
              <th className="px-4 py-3 font-medium">Rol</th>
              <th className="px-4 py-3 font-medium">Estado</th>
              {currentUser?.role === 'SUPER_ADMIN' && <th className="px-4 py-3 font-medium">Acción</th>}
            </tr>
          </thead>
          <tbody className="divide-y">
            {users.map((user) => (
              <tr key={user.id} className={user.deletedAt ? 'text-gray-400' : ''}>
                <td className="px-4 py-3">{user.fullName}</td>
                <td className="px-4 py-3">{user.email}</td>
                <td className="px-4 py-3">{user.username}</td>
                <td className="px-4 py-3">
                  {editingUser === user.id ? (
                    <select
                      value={editRole}
                      onChange={(e) => setEditRole(e.target.value)}
                      className="rounded border px-2 py-1 text-sm"
                    >
                      {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                    </select>
                  ) : (
                    <span className="rounded bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-800">
                      {user.role}
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">
                  {user.deletedAt ? (
                    <span className="text-xs text-gray-400">Eliminado</span>
                  ) : user.isActive ? (
                    <span className="text-xs text-green-600">Activo</span>
                  ) : (
                    <span className="text-xs text-red-600">Inactivo</span>
                  )}
                </td>
                {currentUser?.role === 'SUPER_ADMIN' && (
                  <td className="px-4 py-3">
                    {editingUser === user.id ? (
                      <div className="flex gap-2">
                        <button onClick={() => handleRoleChange(user.id)} className="text-xs text-green-600 hover:underline">Guardar</button>
                        <button onClick={() => setEditingUser(null)} className="text-xs text-gray-600 hover:underline">Cancelar</button>
                      </div>
                    ) : (
                      <button
                        onClick={() => { setEditingUser(user.id); setEditRole(user.role); }}
                        className="text-xs text-blue-600 hover:underline"
                        disabled={!!user.deletedAt}
                      >
                        Editar
                      </button>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
