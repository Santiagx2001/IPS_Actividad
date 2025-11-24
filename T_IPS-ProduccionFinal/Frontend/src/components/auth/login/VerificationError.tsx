import { XCircle, Home, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

const VerificationError = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-6">
          <XCircle className="w-12 h-12 text-red-600" />
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Error de Verificación
        </h1>

        <p className="text-gray-600 mb-8">
          No pudimos verificar tu cuenta. El enlace puede haber expirado o ser inválido.
        </p>

        <div className="space-y-4">
          <Link
            to="/pre-register"
            className="flex items-center justify-center w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <RefreshCw className="w-5 h-5 mr-2" />
            Solicitar Nuevo Enlace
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

export default VerificationError;
