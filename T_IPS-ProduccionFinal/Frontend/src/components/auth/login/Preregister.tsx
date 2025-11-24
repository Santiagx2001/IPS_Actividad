import { Link } from "react-router-dom";
import { useState, ChangeEvent, SyntheticEvent, FormEvent } from "react";
import { Alert, Snackbar, AlertTitle, AlertColor } from "@mui/material";
import axios from "../../../api/axios";
import { ErrorCode } from "../../../constants/errorCodes";

interface FormData {
  firstname: string;
  second_firstname: string;
  lastname: string;
  second_lastname: string;
  phone: string;
  document_type: string;
  document: string;
  email: string;
  password: string;
  verificationType: string;
}

interface AlertState {
  open: boolean;
  severity: AlertColor;
  message: string;
  title: string;
}

const Pregistro = () => {
  // Estados para manejar las alertas
  const [alert, setAlert] = useState<AlertState>({
    open: false,
    severity: 'info' as AlertColor,
    message: '',
    title: ''
  });

  // Estado de carga
  const [loading, setLoading] = useState<boolean>(false)

  // Estados para el formulario
  const [formData, setFormData] = useState<FormData>({
    firstname: '',
    second_firstname: '',
    lastname: '',
    second_lastname: '',
    phone: '',
    document_type: '',
    document: '',
    email: '',
    password: '',
    verificationType: 'token'
  });

  // Función para mostrar alertas
  const showAlert = (severity: AlertColor, message: string, title: string = '') => {
    setAlert({
      open: true,
      severity,
      message,
      title
    });
  };

  // Función para cerrar alertas
  const handleCloseAlert = (event?: SyntheticEvent | Event, reason?: string) => {
    if (reason === 'clickaway') return;
    setAlert({ ...alert, open: false });
  };

  // Separate function for Alert onClose since it has a different signature
  const handleAlertClose = () => {
    setAlert({ ...alert, open: false });
  };

  // Función para manejar cambios en el formulario
  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Función para validar el formulario
  const validateForm = () => {
    const requiredFields: { field: keyof FormData, label: string }[] = [
      { field: 'firstname', label: 'Primer Nombre' },
      { field: 'lastname', label: 'Primer Apellido' },
      { field: 'phone', label: 'Teléfono' },
      { field: 'document_type', label: 'Tipo de Documento' },
      { field: 'document', label: 'Número de Documento' },
      { field: 'email', label: 'Correo electrónico' },
      { field: 'password', label: 'Contraseña' }
    ];

    // Verificar campos requeridos
    for (const { field, label } of requiredFields) {
      if (!formData[field] || formData[field].trim() === '') {
        showAlert('error', `El campo ${label} es obligatorio`, 'Campo requerido');
        return false;
      }
    }

    // Validar formato de correo
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      showAlert('error', 'Por favor ingresa un correo electrónico válido', 'Formato incorrecto');
      return false;
    }

    // Validar contraseña
    if (formData.password.length < 8) {
      showAlert('warning', 'La contraseña debe tener al menos 8 caracteres', 'Contraseña débil');
      return false;
    }

    // Validar número de documento
    if (formData.document.length < 6) {
      showAlert('warning', 'El número de documento debe tener al menos 6 dígitos', 'Documento inválido');
      return false;
    }

    return true;
  };

  // Función para manejar el envío del formulario
  const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();

  if (!validateForm()) return;

  setLoading(true); //activa el loader
  showAlert('info', 'Procesando tu registro, por favor espera...', 'Creando cuenta');

  try {
    await axios.post('specialist/auth/register', {
      firstname: formData.firstname,
      second_firstname: formData.second_firstname,
      lastname: formData.lastname,
      second_lastname: formData.second_lastname,
      phone: formData.phone,
      document_type: formData.document_type,
      document: formData.document,
      email: formData.email,
      password: formData.password,
      verificationType: formData.verificationType
    });

    showAlert('success', `¡Bienvenido ${formData.firstname}! Registro exitoso.`, 'Registro Exitoso');

    setTimeout(() => {
      window.location.href = '/login/specialist';
    }, 2000);

  } catch (error: any) {
    const apiError = error.response?.data;

    switch (apiError?.code) {
      case ErrorCode.EMAIL_ALREADY_EXISTS:
        showAlert('error', 'Este correo ya está registrado', 'Registro Fallido');
      break;

      case ErrorCode.DOCUMENT_ALREADY_EXISTS:
        showAlert('error', 'Este documento ya está registrado', 'Registro Fallido');
      break;

      case ErrorCode.VALIDATION_ERROR:
        showAlert('error', 'Los datos enviados no son validos', 'Registro Fallido')
        break;

      default:
        showAlert('error', apiError?.error || 'Error al registrar.', 'Registro Fallido');

    }
  } finally {
    setLoading(false) //desactiva el loader
  }
};

  const Navbar = () => {
    return (
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-light tracking-wide text-gray-900">
              TELECONSULTAS<span className="font-medium">IPS</span>
            </Link>

            <div className="hidden md:flex items-center space-x-12">
              <Link to="/login/admin" className="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors tracking-wide">
                ADMINISTRADOR
              </Link>
              <Link to="/login" className="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors tracking-wide">
                PACIENTE
              </Link>
              <Link to="/login/specialist" className="text-sm font-medium text-gray-900 border-b border-gray-900 pb-1 tracking-wide">
                INICIAR SESIÓN
              </Link>
            </div>
          </div>
        </div>
      </nav>
    );
  };

  return (
    <div>
      <Navbar/>

      {/* Snackbar para mostrar alertas */}
      <Snackbar
        open={alert.open}
        autoHideDuration={6000}
        onClose={handleCloseAlert}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert
          onClose={handleAlertClose}
          severity={alert.severity}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {alert.title && <AlertTitle>{alert.title}</AlertTitle>}
          {alert.message}
        </Alert>
      </Snackbar>

      {/* Pantalla de Registro */}
      <div className="min-h-screen flex items-center justify-center p-6 bg-gray-100">
        <div className="w-full max-w-4xl shadow-lg rounded-md bg-[#00102D] p-8">
          {/* Formulario de Registro */}
          <form onSubmit={handleSubmit}>
            <div className="mb-6 text-center">
              <h3 className="text-white text-3xl font-extrabold">Registrarse</h3>
              <p className="text-sm mt-4 text-gray-300">
                ¿Ya tienes cuenta?{" "}
                <Link
                  to="/login/specialist"
                  className="text-[#99B3C6] font-semibold hover:underline ml-1">
                  Iniciar sesión aquí
                </Link>
              </p>
            </div>

            {/* Grid de todos los campos del formulario */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Primer Nombre */}
              <div>
                <label className="text-gray-300 text-sm block mb-2">
                  Primer Nombre *
                </label>
                <input
                  name="firstname"
                  type="text"
                  required
                  value={formData.firstname}
                  onChange={handleInputChange}
                  className="w-full text-gray-200 text-sm bg-gray-700 border-b border-gray-500 focus:border-[#99B3C6] focus:bg-transparent px-6 py-3 outline-none rounded-md"
                  placeholder="Introduce tu primer nombre"
                />
              </div>

              {/* Segundo Nombre */}
              <div>
                <label className="text-gray-300 text-sm block mb-2">
                  Segundo Nombre (Opcional)
                </label>
                <input
                  name="second_firstname"
                  type="text"
                  value={formData.second_firstname}
                  onChange={handleInputChange}
                  className="w-full text-gray-200 text-sm bg-gray-700 border-b border-gray-500 focus:border-[#99B3C6] focus:bg-transparent px-6 py-3 outline-none rounded-md"
                  placeholder="Introduce tu segundo nombre"
                />
              </div>

              {/* Primer Apellido */}
              <div>
                <label className="text-gray-300 text-sm block mb-2">
                  Primer Apellido *
                </label>
                <input
                  name="lastname"
                  type="text"
                  required
                  value={formData.lastname}
                  onChange={handleInputChange}
                  className="w-full text-gray-200 text-sm bg-gray-700 border-b border-gray-500 focus:border-[#99B3C6] focus:bg-transparent px-6 py-3 outline-none rounded-md"
                  placeholder="Introduce tu primer apellido"
                />
              </div>

              {/* Segundo Apellido */}
              <div>
                <label className="text-gray-300 text-sm block mb-2">
                  Segundo Apellido (Opcional)
                </label>
                <input
                  name="second_lastname"
                  type="text"
                  value={formData.second_lastname}
                  onChange={handleInputChange}
                  className="w-full text-gray-200 text-sm bg-gray-700 border-b border-gray-500 focus:border-[#99B3C6] focus:bg-transparent px-6 py-3 outline-none rounded-md"
                  placeholder="Introduce tu segundo apellido"
                />
              </div>

              {/* Teléfono */}
              <div>
                <label className="text-gray-300 text-sm block mb-2">
                  Teléfono *
                </label>
                <input
                  name="phone"
                  type="text"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full text-gray-200 text-sm bg-gray-700 border-b border-gray-500 focus:border-[#99B3C6] focus:bg-transparent px-6 py-3 outline-none rounded-md"
                  placeholder="Introduce tu número de teléfono"
                />
              </div>

              {/* Tipo de Documento */}
              <div>
                <label className="text-gray-300 text-sm block mb-2">
                    Tipo de Documento *
                </label>
                <select
                    name="document_type"
                    required
                    value={formData.document_type}
                    onChange={handleInputChange}
                    className="w-full text-white text-sm bg-[#1E293B] border-b border-gray-400 focus:border-[#6393B6] focus:bg-[#27364D] px-6 py-3 outline-none rounded-md">
                    <option value="">
                    Selecciona un tipo de documento
                    </option>
                    <option value="CC" className="text-black bg-white">
                    Cédula de Ciudadanía
                    </option>
                    <option value="TI" className="text-black bg-white">
                    Tarjeta de Identidad
                    </option>
                    <option value="CD" className="text-black bg-white">
                    Cédula de Extranjería
                    </option>
                    <option value="PAS" className="text-black bg-white">
                    Pasaporte
                    </option>
                </select>
              </div>

              {/* Número de Documento */}
              <div>
                <label className="text-gray-300 text-sm block mb-2">
                  Número de Documento *
                </label>
                <input
                  name="document"
                  type="text"
                  required
                  value={formData.document}
                  onChange={handleInputChange}
                  className="w-full text-gray-200 text-sm bg-gray-700 border-b border-gray-500 focus:border-[#99B3C6] focus:bg-transparent px-6 py-3 outline-none rounded-md"
                  placeholder="Introduce tu número de documento"
                />
              </div>

              {/* Correo */}
              <div>
                <label className="text-gray-300 text-sm block mb-2">
                  Correo electrónico *
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full text-gray-200 text-sm bg-gray-700 border-b border-gray-500 focus:border-[#99B3C6] focus:bg-transparent px-6 py-3 outline-none rounded-md"
                  placeholder="Introduce tu correo electrónico"
                />
              </div>

              {/* Contraseña */}
              <div>
                <label className="text-gray-300 text-sm block mb-2">
                  Contraseña *
                </label>
                <input
                  name="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full text-gray-200 text-sm bg-gray-700 border-b border-gray-500 focus:border-[#99B3C6] focus:bg-transparent px-6 py-3 outline-none rounded-md"
                  placeholder="Introduce tu contraseña (mínimo 8 caracteres)"
                />
              </div>
            </div>

            {/* Botones de acción */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <Link to="/login/specialist">
                <button
                  type="button"
                  className="w-full shadow-md py-3 px-5 text-base tracking-wide rounded-md text-gray-700 bg-gray-200 hover:bg-gray-300 focus:outline-none">
                  Cancelar
                </button>
              </Link>
              <button
                type="submit"
                disabled={loading}
                className={`w-full shadow-md py-3 px-5 text-base tracking-wide rounded-md ${loading ? 'bg-gray-400 cursor-not-allowed' : 'text-[#00102D] bg-[#99B3C6] hover:bg-[#7A9BB8]'}  focus:outline-none`}>
                {loading ? "Registrando..." : "Registrarme"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Pregistro;
