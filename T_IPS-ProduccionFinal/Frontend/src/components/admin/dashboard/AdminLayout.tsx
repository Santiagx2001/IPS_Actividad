import { Outlet, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import NavAdmin from '../NavAdmin';

export const AdminLayout = () => {
  const { isAuthenticated, role } = useAuth();
  const location = useLocation();

  // If user is not authenticated or not an admin, redirect to login
  if (!isAuthenticated || role !== 'admin') {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return (
    <div>
      <NavAdmin activeTab="dashboard" />
      <main>
        <Outlet />
      </main>
    </div>
  );
};
