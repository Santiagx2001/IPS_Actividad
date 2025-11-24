import { Outlet, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import NavAdmin from '../../admin/NavAdmin'; // Using admin navbar as a base for specialist

export const SpecialistLayout = () => {
  const { isAuthenticated, role } = useAuth();
  const location = useLocation();

  // If user is not authenticated or not a specialist, redirect to login
  if (!isAuthenticated || role !== 'specialist') {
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
