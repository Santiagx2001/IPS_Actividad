import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, LogOut } from 'lucide-react';


interface NavAdminProps {
  activeTab: string;
}

const NavAdmin: React.FC<NavAdminProps> = ({ activeTab }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };


    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);


  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
     
      const keysToRemove = [
        'authToken', 'user', 'refreshToken',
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
     
      window.location.href = '/';
     
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
      window.location.href = '/';
    } finally {
      setIsLoggingOut(false);
    }
  };


  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };


  const getTitle = () => {
    switch (activeTab) {
      case 'dashboard':
        return 'Panel de Control';
      case 'users':
        return 'Gestión de Usuarios';
      case 'specialists':
        return 'Gestión de Especialistas';
      case 'services':
        return 'Gestión de Servicios';
      default:
        return 'Panel de Control';
    }
  };


  return (
    <header className="bg-white shadow-sm z-10 h-16 mb-6 rounded-lg">
      <div className="flex items-center justify-between px-6 h-full">
        <div className="flex items-center">
          <span className="text-base font-medium text-gray-600">
            {getTitle()}
          </span>
        </div>


        <div className="relative" ref={dropdownRef}>
          <div
            className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 px-3 py-2 rounded-lg transition-colors"
            onClick={toggleDropdown}
          >
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-base font-medium text-blue-700">A</span>
            </div>
            <span className="text-base font-medium text-gray-700">Admin</span>
            <ChevronDown
              size={16}
              className={`text-gray-400 transition-transform duration-200 ${
                isOpen ? 'rotate-180' : 'rotate-0'
              }`}
            />
          </div>


          {isOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white hover:bg-gray-50 rounded-md shadow-lg border border-gray-200 z-50">
              <div className="py-1">
                <button
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="flex items-center w-full px-4 py-2 text-base text-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                  {isLoggingOut ? (
                    <>
                      <div className="animate-spin h-4 w-4 border-2 border-gray-600 border-t-transparent rounded-full mr-3"></div>
                      Cerrando sesión...
                    </>
                  ) : (
                    <>
                      <LogOut size={16} className="mr-3 text-red-700" />
                      Cerrar Sesión
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};


export default NavAdmin;