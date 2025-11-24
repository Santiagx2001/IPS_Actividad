import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[];
}

const ProtectedRoute = ({ children, allowedRoles }: ProtectedRouteProps) => {
  const { isAuthenticated, role, hasRole } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Si el usuario no está autenticado, redirigir al login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Si se especifican roles permitidos, verificar que el usuario tenga uno de esos roles
  if (allowedRoles && !hasRole(allowedRoles)) {
    // Si el usuario no tiene un rol permitido, redirigir al dashboard correspondiente según su rol
    if (role === 'admin') {
      return <Navigate to="/admin/dashboard" replace />;
    } else if (role === 'specialist') {
      return <Navigate to="/specialist/dashboard" replace />;
    } else {
      return <Navigate to="/user/profile" replace />;
    }
  }

  // Si está autenticado y tiene permiso, mostrar el componente
  return <>{children}</>;
};

export default ProtectedRoute;