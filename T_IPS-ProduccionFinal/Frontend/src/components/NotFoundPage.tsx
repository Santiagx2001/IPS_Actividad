import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-gray-800">404</h1>
        <h2 className="text-3xl font-semibold text-gray-700 mt-4">Página no encontrada</h2>
        <p className="text-gray-600 mt-2">Lo sentimos, la página que estás buscando no existe.</p>
        <Link
          to="/" 
          className="mt-6 px-6 py-3 bg-[#003366] text-white rounded-md hover:bg-[#00102D] transition-colors inline-block"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
