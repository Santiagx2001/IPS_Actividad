import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import axios from '../../../api/axios';
import Customer_Persona_3D from '../../../assets/img_user/Customer Persona 3D Animated Icon (1) 1 (1).png';

interface FormData {
  email: string;
  password: string;
  remember: boolean;
}

const SpecialistLogin = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
    remember: false,
  });
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/specialist/auth/login', {
        email: formData.email,
        password: formData.password
      });

      if (response.data && response.data.token) {
        // Login exitoso
        const { token, user } = response.data;
        login(token, user, 'specialist');
        navigate('/specialist/dashboard');
      } else {
        setError('Error en la respuesta del servidor');
      }
    } catch (err: any) {
      console.error('Error de login especialista:', err);
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (err.response?.status === 401) {
        setError('Credenciales incorrectas');
      } else {
        setError('Error al iniciar sesión como especialista');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <div className="grid md:grid-cols-2 items-center gap-4 max-md:gap-8 max-w-6xl max-md:max-w-lg w-full p-4 m-4 shadow-lg rounded-md">
        <div className="md:h-full rounded-xl lg:p-0 p-8">
          <img
            src={Customer_Persona_3D}
            className="w-full h-full object-contain"
            alt="login-image"
          />
        </div>

        <div className="md:max-w-md w-full px-4 py-4">
          <form onSubmit={handleSubmit}>
            <div className="mb-12">
              <h3 className="text-gray-800 text-3xl font-extrabold">Médico - Iniciar Sesión</h3>
              <p className="text-sm mt-4 text-gray-800">
                ¿No tienes cuenta?{' '}
                <Link to="/register" className="text-[#003366] font-semibold hover:underline ml-1">
                  Regístrate aquí
                </Link>
              </p>
            </div>

            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

            <div>
              <label className="text-gray-800 text-xs block mb-2">Correo electrónico</label>
              <input
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full text-gray-800 text-sm border-b border-gray-300 focus:border-[#003366] px-2 py-3 outline-none"
                placeholder="Introduce tu correo"
              />
            </div>

            <div className="mt-8">
              <label className="text-gray-800 text-xs block mb-2">Contraseña</label>
              <input
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="w-full text-gray-800 text-sm border-b border-gray-300 focus:border-[#003366] px-2 py-3 outline-none"
                placeholder="Introduce tu contraseña"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 mt-6">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember"
                  type="checkbox"
                  checked={formData.remember}
                  onChange={handleChange}
                  className="h-4 w-4 shrink-0 text-[#003366] focus:ring-[#003366] border-gray-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-3 block text-sm text-gray-800">
                  Recuérdame
                </label>
              </div>
              <div>
                <a href="/recover-password" className="text-[#003366] font-semibold text-sm hover:underline">
                  ¿Olvidaste tu contraseña?
                </a>
              </div>
            </div>

            <div className="mt-12">
              <button
                type="submit"
                disabled={loading}
                className="w-full shadow-xl py-2.5 px-4 text-sm tracking-wide rounded-md text-white bg-[#003366] hover:bg-[#00102D] focus:outline-none disabled:opacity-50"
              >
                {loading ? 'Iniciando sesión...' : 'Iniciar sesión como médico'}
              </button>
            </div>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                ¿Eres paciente? <Link to="/login" className="text-[#003366] hover:underline">Inicia sesión aquí</Link>
              </p>
              <p className="text-sm text-gray-600">
                ¿Eres administrador? <Link to="/login/admin" className="text-[#003366] hover:underline">Inicia sesión aquí</Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SpecialistLogin;