import { CheckCircle, Home, LogIn } from 'lucide-react';
import { Link } from 'react-router-dom';

const VerificationSuccess = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
          <CheckCircle className="w-12 h-12 text-green-600" />
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          ¡Verificación Exitosa!
        </h1>

        <p className="text-gray-600 mb-8">
          Tu cuenta ha sido verificada correctamente. Ya puedes iniciar sesión y acceder a todos los servicios.
        </p>

        <div className="space-y-4">
          <Link
            to="/login"
            className="flex items-center justify-center w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <LogIn className="w-5 h-5 mr-2" />
            Iniciar Sesión
          </Link>

          <Link
            to="/"
            className="flex items-center justify-center w-full px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
          >
            <Home className="w-5 h-5 mr-2" />
            Volver al Inicio
          </Link>
        </div>
      </div>
    </div>
  );
};

export default VerificationSuccess;
