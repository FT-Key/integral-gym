import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore.ts';

interface PrivateRouteProps {
  children: React.ReactNode;
  requiredPermission?: string;
}

export function PrivateRoute({ children, requiredPermission }: PrivateRouteProps) {
  const { isAuthenticated, isLoading, user } = useAuthStore();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-500 border-t-transparent" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiredPermission && user) {
    if (user.role !== 'SUPER_ADMIN' && !user.permissions.includes(requiredPermission)) {
      return <Navigate to="/" replace />;
    }
  }

  return <>{children}</>;
}
