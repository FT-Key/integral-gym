import { useState, useEffect } from 'react';
import { api } from '../lib/api.ts';

interface Role {
  id: string;
  name: string;
  description: string | null;
  isSystem: boolean;
  permissions: string[];
}

const MODULES = ['dashboard', 'clients', 'memberships', 'payments', 'attendance', 'products', 'suppliers', 'employees', 'reports', 'settings'];
const ACTIONS = ['read', 'write', 'delete', 'admin'] as const;

export function RolesPage() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingRole, setEditingRole] = useState<string | null>(null);
  const [editPermissions, setEditPermissions] = useState<string[]>([]);

  const fetchRoles = async () => {
    const res = await api.get<Role[]>('/roles');
    if (res.success && res.data) {
      setRoles(res.data);
    }
    setLoading(false);
  };

  useEffect(() => { fetchRoles(); }, []);

  const togglePermission = (perm: string) => {
    setEditPermissions((prev) =>
      prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm],
    );
  };

  const handleSave = async (roleId: string) => {
    await api.put(`/roles/${roleId}`, { permissions: editPermissions });
    setEditingRole(null);
    fetchRoles();
  };

  if (loading) return <div className="p-4">Cargando...</div>;

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Roles y Permisos</h1>
      <div className="space-y-6">
        {roles.map((role) => (
          <div key={role.id} className="rounded-lg border p-4">
            <div className="mb-2 flex items-center justify-between">
              <div>
                <h3 className="font-semibold">{role.name}</h3>
                {role.description && <p className="text-sm text-gray-600">{role.description}</p>}
              </div>
              {role.isSystem && <span className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-500">Sistema</span>}
            </div>

            {editingRole === role.id ? (
              <div>
                <div className="mb-3 grid grid-cols-2 gap-2 md:grid-cols-4">
                  {MODULES.map((mod) => (
                    <div key={mod} className="rounded bg-gray-50 p-2">
                      <p className="mb-1 text-xs font-medium capitalize">{mod}</p>
                      {ACTIONS.map((act) => {
                        const perm = `${mod}_${act}`;
                        return (
                          <label key={perm} className="flex items-center gap-1 text-xs">
                            <input
                              type="checkbox"
                              checked={editPermissions.includes(perm)}
                              onChange={() => togglePermission(perm)}
                              className="rounded"
                            />
                            {act}
                          </label>
                        );
                      })}
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleSave(role.id)} className="rounded bg-green-600 px-3 py-1 text-xs text-white hover:bg-green-700">Guardar</button>
                  <button onClick={() => setEditingRole(null)} className="rounded bg-gray-200 px-3 py-1 text-xs hover:bg-gray-300">Cancelar</button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {role.permissions.map((p) => (
                    <span key={p} className="rounded bg-gray-100 px-2 py-0.5 text-xs">{p}</span>
                  ))}
                </div>
                <button
                  onClick={() => { setEditingRole(role.id); setEditPermissions([...role.permissions]); }}
                  className="text-xs text-blue-600 hover:underline"
                >
                  Editar permisos
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
