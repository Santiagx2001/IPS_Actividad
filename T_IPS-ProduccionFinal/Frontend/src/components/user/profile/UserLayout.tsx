import { Outlet, Navigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import NavbarI from './NavbarI'; // User navbar

export const UserLayout = () => {
  const { isAuthenticated, role } = useAuth();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  // If user is not authenticated or not a user, redirect to login
  if (!isAuthenticated || role !== 'user') {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return (
    <div>
      <NavbarI isOpen={isOpen} sidebarChange={setIsOpen} />
      <main>
        <Outlet />
      </main>
    </div>
  );
};
