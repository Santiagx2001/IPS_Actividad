import { useAuth } from '../context/AuthContext';
import axios from '../api/axios';
import { AxiosRequestConfig, AxiosResponse } from 'axios';

interface ApiCallConfig extends AxiosRequestConfig {
  timeout?: number;
}

const useAuthenticatedApi = () => {
  const { token } = useAuth();

  const apiCall = async <T = any>(method: string, url: string, data: any = null, config: ApiCallConfig = {}): Promise<T> => {
    if (!token) {
      throw new Error('No hay token de autenticación disponible');
    }

    const defaultConfig: ApiCallConfig = {
      timeout: 10000, // 10 segundos por defecto
      ...config,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        ...config.headers,
      } as any,
    };

    try {
      let response: AxiosResponse<T>;
      switch (method.toLowerCase()) {
        case 'get':
          response = await axios.get<T>(url, defaultConfig);
          break;
        case 'post':
          response = await axios.post<T>(url, data, defaultConfig);
          break;
        case 'put':
          response = await axios.put<T>(url, data, defaultConfig);
          break;
        case 'delete':
          response = await axios.delete<T>(url, { ...defaultConfig, data });
          break;
        default:
          throw new Error(`Método HTTP no soportado: ${method}`);
      }
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 401) {
        // Token expirado o inválido
        throw new Error('Sesión expirada. Por favor, inicia sesión nuevamente.');
      }
      throw error;
    }
  };

  return {
    get: <T = any>(url: string, config?: ApiCallConfig) => apiCall<T>('get', url, null, config),
    post: <T = any>(url: string, data?: any, config?: ApiCallConfig) => apiCall<T>('post', url, data, config),
    put: <T = any>(url: string, data?: any, config?: ApiCallConfig) => apiCall<T>('put', url, data, config),
    delete: <T = any>(url: string, data?: any, config?: ApiCallConfig) => apiCall<T>('delete', url, data, config),
  };
};

export default useAuthenticatedApi;
