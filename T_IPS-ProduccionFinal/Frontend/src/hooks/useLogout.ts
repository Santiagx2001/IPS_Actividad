import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const useLogout = () => {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);

      // Use the auth context to properly handle logout
      await logout();

      // Additional cleanup if needed
      const keysToRemove = [
        'userPreferences', 'appSettings', 'cartItems'
      ];
      keysToRemove.forEach(key => localStorage.removeItem(key));

      sessionStorage.clear();

      document.cookie.split(";").forEach(cookie => {
        const eqPos = cookie.indexOf("=");
        const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
        document.cookie = `${name.trim()}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
      });

      if ('caches' in window) {
        const cacheNames = await caches.keys();
        await Promise.all(
          cacheNames.map(cacheName => caches.delete(cacheName))
        );
      }

      await new Promise(resolve => setTimeout(resolve, 500));

      navigate('/');

    } catch (error) {
      console.error('Error al cerrar sesión:', error);
      navigate('/');
    } finally {
      setIsLoggingOut(false);
    }
  };

  return { handleLogout, isLoggingOut };
};
