import axios from '../api/axios';
import { LoginResult, RegisterResult, VerifyTokenResult } from '../types';
import { IAuthService } from './interfaces/IAuthService';

// Servicio de autenticación unificado que maneja todos los roles
export const authService: IAuthService = {
  // Login unificado que determina automáticamente el rol del usuario
  login: async (email: string, password: string): Promise<LoginResult> => {
    // Definir el orden de prioridad para el login
    const loginAttempts = [
      { endpoint: '/api/login', role: 'user', name: 'Usuario' },
      { endpoint: '/specialist/auth/login', role: 'specialist', name: 'Especialista' },
      { endpoint: '/admin/auth/login', role: 'admin', name: 'Administrador' }
    ];

    for (const attempt of loginAttempts) {
      try {
        const response = await axios.post(attempt.endpoint, { email, password });

        if (response.data && (response.data.token || response.data.data?.token)) {
          // Extraer token del response (puede estar en diferentes formatos según el endpoint)
          const token = response.data.token || response.data.data?.token;
          const user = response.data.user || response.data.data?.user || null;
          
          return {
            token: token,
            user: user,
            role: attempt.role,
            success: true,
            message: `Login de ${attempt.name} exitoso`
          };
        }
      } catch (error: any) {
        // Registrar error específico pero continuar con el siguiente intento
        console.debug(`Falló intento de login como ${attempt.name}:`, error.response?.data || error.message);
      }
    }

    // Si llegamos aquí, todos los intentos fallaron
    return {
      token: null,
      user: null,
      role: null,
      success: false,
      message: 'Credenciales incorrectas o usuario no encontrado'
    };
  },

  // Registro de usuario regular
  register: async (userData: any): Promise<RegisterResult> => {
    try {
      const response = await axios.post('/api/register', userData);
      return {
        success: true,
        data: response.data,
        message: 'Usuario registrado exitosamente'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data || error.message,
        message: 'Error al registrar usuario'
      };
    }
  },

  // Registro de especialista
  registerSpecialist: async (specialistData: any): Promise<RegisterResult> => {
    try {
      const response = await axios.post('/specialist/auth/register', specialistData);
      return {
        success: true,
        data: response.data,
        message: 'Especialista registrado exitosamente'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data || error.message,
        message: 'Error al registrar especialista'
      };
    }
  },

  // Verificar token y obtener rol actual
  verifyToken: async (token: string | null): Promise<VerifyTokenResult> => {
    if (!token) {
      return { valid: false, role: null, user: null };
    }

    // Definir el orden de prioridad para la verificación
    const verificationAttempts = [
      { endpoint: '/api/user/profile', role: 'user' },
      { endpoint: '/specialist/profile', role: 'specialist' },
      { endpoint: '/admin/profile', role: 'admin' }
    ];

    for (const attempt of verificationAttempts) {
      try {
        const response = await axios.get(attempt.endpoint, {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (response.data) {
          return {
            valid: true,
            role: attempt.role,
            user: response.data,
            token: token
          };
        }
      } catch (error: any) {
        console.debug(`Falló verificación como ${attempt.role}:`, error.message);
      }
    }

    return { valid: false, role: null, user: null };
  },

  // Logout - limpiar sesión
  logout: async (): Promise<RegisterResult> => {
    // No hay endpoint específico de logout en el backend, 
    // simplemente limpiar el token del frontend
    return { success: true, message: 'Sesión cerrada correctamente' };
  }
};